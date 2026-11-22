import sys
import os
import json
import torch
import pandas as pd
import whisperx
from pyannote.audio import Pipeline

# device
# • "cuda": Usa una tarjeta gráfica NVIDIA. Es la opción recomendada por velocidad.
# • "cpu": Usa el procesador. Es mucho más lento, ideal solo si no tienes gráfica dedicada.

# model_name
#• "tiny": ~1 GB VRAM. Extremadamente rápido, precisión básica.
#• "base": ~1 GB VRAM. Rápido, algo mejor que tiny.
#• "small": ~2 GB VRAM. Buen equilibrio para pruebas rápidas.
#• "medium": ~5 GB VRAM. Muy buena precisión en español.
#• "large-v2" / "large-v3": ~10 GB VRAM (en float16). Máxima precisión disponible.
#• "large-v3-turbo": ~6 GB VRAM. Casi la misma precisión que large-v3 pero mucho más rápido.

# compute_type
#• "float16": Máxima precisión y velocidad en GPUs NVIDIA modernas (RTX serie 2000 en adelante). No funciona en CPU.
#• "int8_float16": Mezcla ambos; mantiene gran precisión reduciendo el consumo de VRAM. Ideal para GPUs con poca memoria (ej. 4 GB o 6 GB).
#• "int8": Consume la mitad de memoria que float16 y es el más rápido en CPU, con una pérdida de precisión casi imperceptible.
#• "float32": Precisión completa sin compresión. Consume mucha memoria y es lento; solo útil si tu hardware antiguo falla con los anteriores.


DEVICE = "cuda"
MODEL_NAME = "medium"
COMPUTE_TYPE = "int8_float16"

LANGUAGE = "es"
VAD_METHOD = "silero"

BATCH_SIZE = 4



def main():

    # Prevent memory fragmentation in PyTorch before importing torch/whisperx
    os.environ["PYTORCH_CUDA_ALLOC_CONF"] = "expandable_segments:True"

    # Validate that the path to the audio file is received as an argument
    if len(sys.argv) < 2:
        print(json.dumps({"error": "The audio file path was not provided."}))
        sys.exit(1)

    audio_file_path = sys.argv[1]

    # Hugging Face token
    hf_token = os.environ.get("HF_TOKEN", "TU_TOKEN_DE_HUGGING_FACE")

    try:
        # Load the WhisperX model
        model = whisperx.load_model(
            MODEL_NAME,
            DEVICE,
            compute_type=COMPUTE_TYPE,
            language=LANGUAGE,
            vad_method=VAD_METHOD,
        )

        # Load and transcribe the audio (reduced batch_size to avoid VRAM overflow)
        audio = whisperx.load_audio(audio_file_path)
        result = model.transcribe(audio, batch_size=BATCH_SIZE, language=LANGUAGE)

        # Align word timestamps
        model_a, metadata = whisperx.load_align_model(
            language_code=result["language"], 
            device=DEVICE
        )

        result = whisperx.align(
            result["segments"],
            model_a,
            metadata,
            audio,
            DEVICE,
            return_char_alignments=False,
        )

        # Load the Pyannote diarization pipeline (v3.1)
        diarize_model = Pipeline.from_pretrained(
            "pyannote/speaker-diarization-3.1",
            token=hf_token
        )

        if DEVICE == "cuda":
            diarize_model.to(torch.device("cuda"))

        # Prepare the audio in memory (avoids the torchcodec error with .m4a files)
        waveform = torch.from_numpy(audio).unsqueeze(0)

        # WhisperX normalizes audio to 16kHz
        sample_rate = 16000

        audio_input = {
            "waveform": waveform,
            "sample_rate": sample_rate
        }

        # Perform diarization using the audio in memory
        diarize_output = diarize_model(audio_input)
        
        # Extract the annotation safely
        annotation = diarize_output.speaker_diarization if hasattr(diarize_output, "speaker_diarization") else diarize_output

        # Convert Pyannote output into a Pandas DataFrame compatible with WhisperX
        records = []
        for segment, _, speaker in annotation.itertracks(yield_label=True):
            records.append({
                "start": segment.start, 
                "end": segment.end, 
                "speaker": speaker
            })
        diarize_df = pd.DataFrame(records)

        # Assign speakers to the final transcription result
        result = whisperx.assign_word_speakers(diarize_df, result)

        # Return the complete result in JSON format for Node.js
        print(json.dumps(result, ensure_ascii=False))

    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)

if __name__ == "__main__":
    main()