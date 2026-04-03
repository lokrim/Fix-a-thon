
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');
var jwt = require('jsonwebtoken');
var User = require('../models/User');

router.post('/register', authController.registerUser);
router.post('/login', async (req, res) => {
    try {
        var { email, password } = req.body;
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }
        if (password !== user.password) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        var payload = {
            user: {
                id: user.id
            }
        };
        jwt.sign(payload, 'supersecretkey123', (err, token) => {
            if (err) throw err;
            res.cookie('token', token, { httpOnly: true, secure: false });
      
            res.json({ token, user });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

router.get('/', auth, authController.getUserProfile);

module.exports = router;
