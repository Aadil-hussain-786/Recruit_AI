require('dotenv').config();
const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
const path = require('path');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

require('./config/passport');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'recruit-ai-dev-secret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/recruit-ai',
      collectionName: 'sessions',
    }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use('/api/auth', require('./routes/auth'));

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/login.html', (req, res) => {
  if (req.isAuthenticated()) return res.redirect('/dashboard.html');
  res.sendFile(path.join(__dirname, '..', 'public', 'login.html'));
});

app.get('/signup.html', (req, res) => {
  if (req.isAuthenticated()) return res.redirect('/dashboard.html');
  res.sendFile(path.join(__dirname, '..', 'public', 'signup.html'));
});

app.get('/dashboard.html', (req, res) => {
  if (!req.isAuthenticated()) return res.redirect('/login.html');
  res.sendFile(path.join(__dirname, '..', 'public', 'dashboard.html'));
});

app.listen(PORT, () => {
  console.log(`Recruit AI server running on http://localhost:${PORT}`);
});
