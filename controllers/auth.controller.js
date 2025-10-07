// controllers/auth.controller.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/auth.config');
const db = require('../models');
const User = db.User;
const Cart = db.Cart;

exports.register = async (req, res) => {
  try {
    const { username, email, password, firstName, lastName, phone } = req.body;

    const hashedPassword = bcrypt.hashSync(password, 8);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      firstName,
      lastName,
      phone
    });

    await Cart.create({ userId: user.id });

    res.status(201).json({ message: 'User registered successfully', userId: user.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password);

    if (!passwordIsValid) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, config.secret, {
      expiresIn: config.jwtExpiration
    });
// Set access token in HTTP-Only cookies
// res.cookie('accessToken', token, {
//   httpOnly: true,
//   secure: process.env.NODE_ENV === 'production',
//   maxAge: config.jwtExpiration * 1000
// });
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      accessToken: token
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};