var User = require("../models/User")
var jwt = require("jsonwebtoken")

exports.registerUser = async (req, res) => {
	try {
		var { name, email, password } = req.body;

		var user = await User.findOne({ email });
		if (user) {
			return res.status(400).json({ msg: "User already exists" });
		}

		user = new User({
			name,
			email,
			password
		})

		await user.save()

		var payload = {
			user: {
				id: user.id
			}
		}
		jwt.sign(payload, "supersecretkey123", (err, token) => {
			if (err) throw err
			res.json({ token });
		});
	} catch (err) {
		console.error(err.message)
		res.status(500).send("Server error")
	}
}

exports.loginUser = async (req, res) => {
	return res.status(500).json({ error: "Method moved" })
}

exports.getUserProfile = async (req, res) => {
	const user = User.findById(req.user.id).select("-password");
  
	res.json(user)
}
