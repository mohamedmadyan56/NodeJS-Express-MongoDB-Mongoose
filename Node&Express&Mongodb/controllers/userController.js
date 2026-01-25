const fs = require ('fs');
let users = JSON.parse(
  fs.readFileSync(`${__dirname}/../dev-data/data/users.json`)
);



exports.getAllUsers = (req, res) => {
    res.json(users);
};

exports.createUser = (req, res) => {
    const newUser = { id: users.length + 1, ...req.body };
    users.push(newUser);
    res.status(201).json(newUser);
};

exports.getUserById = (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
};

exports.updateUser = (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    Object.assign(user, req.body);
    res.json(user);
};

exports.deleteUser = (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.status(204).send();
};
