const { Router } = require('express');
const router = Router();
const { getUsers, getUser, createUser, updateUser, deleteUser } = require('../controllers/userController');
const upload = require('../middlewares/upload');
const { auth } = require('../middlewares/auth');

router.get('/', auth(), getUsers);
router.get('/:id', auth(), getUser);

router.post('/', auth(['admin']), upload.single('avatarUrl'), createUser);
router.put('/:id', auth(['admin']), upload.single('avatarUrl'), updateUser);
router.delete('/:id', auth(['admin']), deleteUser);

module.exports = router;
