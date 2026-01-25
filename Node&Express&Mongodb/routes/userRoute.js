const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');


router.get('/', userController.getAllUsers);      // GET all users
router.post('/', userController.createUser);     // POST new user
router.get('/:id', userController.getUserById);  // GET user by id
router.patch('/:id', userController.updateUser); // PATCH user
router.delete('/:id', userController.deleteUser); //Delete



module.exports = router;


