const User = require("../models/User");

exports.register = async (req, res) => {
    const { username, password } = req.body;

    const user = new User({ username, password });
    await user.save();

    res.json({ message: "User Registered" });
};

exports.login = async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if(user){
        res.json({ message: "Login Success" });
    } else {
        res.json({ message: "Invalid Credentials" });
    }
};