const UserService = require('../services/userService');


class UserController {

  constructor() {
    this.userService = new UserService();
    this.listUsers = this.listUsers.bind(this);
  }

  async listUsers(req, res, next) {

    try {
    
      const isActive = req.query.active !== undefined ? req.query.active === 'true' : true;

      const users = await this.userService.getUsersForList(isActive);

      if (req.get('Accept') === 'application/json') {
        return res.json({ usersList: users });
      }

      // Display the users view (si se abre desde el navegador)
      res.render('userView', { 
        title: 'UserList - My Testing Web Site',
        usersList: users 
      });

    } catch (error) {
      next(error); 
    }
  }
}

module.exports = UserController;