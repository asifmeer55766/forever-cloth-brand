const jwt = require('jsonwebtoken');
const User = require('../models/user')
const bcrypt = require('bcrypt');

const Registration = async (req, res) => {

    const { username, email, password, adminKey } = req.body;
    const role = adminKey === process.env.ADMIN_SECRET_KEY ? 'admin' : 'user';

    if (!username || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role
        });

        await newUser.save();

        res.status(201).json({ message: "Registration successful" });
        res.json(newUser);
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ message: "Server error" });
    }
};



const Login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ message: "Email and password are required" });

    try {
        const user = await User.findOne({ email });

        if (!user) return res.status(401).json({ message: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch)
            return res.status(401).json({ message: "Invalid credentials" });

        // console.log("User from DB:", user);
        // console.log("Role from DB:", user.role);
        // console.log("Secret Key:", process.env.ADMIN_SECRET_KEY);


        // Create JWT with role
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.ADMIN_SECRET_KEY,
            { expiresIn: '1h' }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            role: user.role
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Server error during login" });
    }
};


// const getLoggedInUser = (req, res) => {
//     try {
//         res.json({
//             name: req.user.username,
//             email: req.user.email,
//             role: req.user.role,
//         });
//     } catch (err) {
//         res.status(500).json({ message: "Unable to fetch user" });
//     }
// };


module.exports = { Registration, Login };
