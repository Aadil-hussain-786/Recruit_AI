const router = require('express').Router();
const passport = require('passport');
const User = require('../models/User');
const { ensureAuthenticated } = require('../middleware/auth');

// --- Email / Password Signup ---
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const user = await User.create({ name, email, password, provider: 'local' });

    req.login(user, (err) => {
      if (err) return res.status(500).json({ error: 'Login after signup failed.' });
      return res.status(201).json({ user: user.toPublicJSON() });
    });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ error: 'Server error during signup.' });
  }
});

// --- Email / Password Login ---
router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return res.status(500).json({ error: 'Server error during login.' });
    if (!user) return res.status(401).json({ error: info?.message || 'Invalid credentials.' });

    req.login(user, (loginErr) => {
      if (loginErr) return res.status(500).json({ error: 'Session error.' });
      return res.json({ user: user.toPublicJSON() });
    });
  })(req, res, next);
});

// --- Logout ---
router.post('/logout', (req, res) => {
  req.logout((err) => {
    if (err) return res.status(500).json({ error: 'Logout failed.' });
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      return res.json({ message: 'Logged out.' });
    });
  });
});

// --- Current User ---
router.get('/me', ensureAuthenticated, (req, res) => {
  return res.json({ user: req.user.toPublicJSON() });
});

// --- Google OAuth ---
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/login.html?error=google_failed' }),
  (req, res) => res.redirect('/dashboard.html')
);

// --- GitHub OAuth ---
router.get(
  '/github',
  passport.authenticate('github', { scope: ['user:email'] })
);

router.get(
  '/github/callback',
  passport.authenticate('github', { failureRedirect: '/login.html?error=github_failed' }),
  (req, res) => res.redirect('/dashboard.html')
);

module.exports = router;
