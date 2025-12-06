const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Tenant, User } = require('../models');
require('dotenv').config();

const router = express.Router();

// POST /api/auth/register-tenant
router.post('/register-tenant', async (req, res) => {
  try {
    const { tenantName, tenantIdentifier, email, password } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already used' });

    const tenant = await Tenant.create({
      name: tenantName,
      identifier: tenantIdentifier
    });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      passwordHash,
      tenantId: tenant.id
    });

    const token = jwt.sign(
      { id: user.id, email: user.email, tenantId: tenant.id },
      process.env.JWT_SECRET,
      { expiresIn: '12h' }
    );

    res.json({ token, tenantId: tenant.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user.id, email: user.email, tenantId: user.tenantId },
      process.env.JWT_SECRET,
      { expiresIn: '12h' }
    );

    res.json({ token, tenantId: user.tenantId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
});

module.exports = router;
