const express = require('express');
const router = express.Router();

const { Registration, Login } = require('../controllers/authentication');
const { authenticateUser, authorizeRole } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');
const { addproducts } = require('../controllers/addproducts');
const { getLoggedInUser } = require('../controllers/authentication');
const authMiddleware = require('../middleware/authMiddleware'); // your auth


// Public routes
router.post('/register', Registration);
router.post('/login', Login);
router.post('/add-product', upload.single('product_img'), addproducts)

// GET /api/user/me
// router.get('/me', authMiddleware, getLoggedInUser);

// Protected route for admin only
router.get('/admin-dashboard', authenticateUser, authorizeRole('admin'), (req, res) => {
    res.json({ message: `Welcome Admin: ${req.user.userId}` });
});

// Protected route for general users
router.get('/user-dashboard', authenticateUser, authorizeRole('user'), (req, res) => {
    res.json({ message: `Welcome User: ${req.user.userId}` });
})



module.exports = router;
