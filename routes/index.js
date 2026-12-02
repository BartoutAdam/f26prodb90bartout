const express = require('express');
const passport = require('passport');
const Account = require('../models/account');

const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Volcanoes', user: req.user });
});

router.get('/register', (req, res) => {
  res.render('register', { title: 'Register' });
});

router.post('/register', async (req, res, next) => {
  try {
    await Account.register(
      new Account({ username: req.body.username }),
      req.body.password
    );
    res.redirect('/');
  } catch (err) {
    if (err.name === 'UserExistsError' || err.code === 11000) {
      return res.status(409).render('register', {
        title: 'Register',
        error: 'That username is already taken.'
      });
    }
    return next(err);
  }
});

router.get('/login', (req, res) => {
  res.render('login', { title: 'Login' });
});

router.post('/login', passport.authenticate('local'), (req, res) => {
  res.redirect('/');
});

router.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect('/');
  });
});

router.get('/ping', (req, res) => {
  res.send('pong');
});

module.exports = router;