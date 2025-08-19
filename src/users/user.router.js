import Router from 'express';

import { userSchema } from './user.model.js';

import { signup } from './user.controller.js';

const router =Router();

router.get('/', (req, res) => {
  res.send('User module is working');
});

router.post('/signup',signup );

router.put('/update', updateUser);

router.get('/by email', getUserByEmail);

router.get('/by id', getUserById);

modile.exports = router ;