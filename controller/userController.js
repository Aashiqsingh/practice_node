const userModel = require('../model/userModel');
const emailUtil = require("../util/EmailUtil");

const addUser = async (req, res) => {
    try {
        const otp = Math.floor(1000 + Math.random() * 9000);
        console.log("otp....", otp);

        // Send OTP email
        const response = await emailUtil.sendingMail(
            req.body.email,
            "Verification for signing..",
            otp
        );
        console.log(response);

        // Create user with OTP and expiry
        const user = await userModel.create({
            ...req.body,
            status: 'pending',
            otp,
            otpExpiry: new Date(Date.now() + 5 * 60 * 1000) // valid 5 mins
        });

        if (user) {
            return res.json({
                message: 'User added successfully. Please verify OTP sent to email.',
                data: { email: user.email, status: user.status }
            });
        } else {
            return res.json({
                message: 'User not added',
                data: null
            });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Internal server error',
            error: error.message
        });
    }
};

const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({
                message: 'User not found',
                data: null
            });
        }

        // console.log("user otp ....", user.otp);
        // console.log("otp ....", otp);

        if (user.otp != otp) {
            return res.json({
                message: 'OTP not matched',
                data: null
            });
        }

        if (user.otpExpiry < Date.now()) {
            return res.json({
                message: 'OTP expired',
                data: null
            });
        }

        // OTP is valid
        user.status = 'approved';
        user.otp = null;
        user.otpExpiry = null;
        await user.save();

        return res.json({
            message: 'User verified successfully',
            data: { email: user.email, status: user.status }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Internal server error',
            error: error.message
        });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({
                message: 'User not found',
                data: null
            });
        }

        if (user.status === 'pending') {
            return res.json({
                message: 'User not verified',
                data: null
            });
        }

        return res.json({
            message: 'User login successfully',
            data: user
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Internal server error',
            error: error.message
        });
    }
};

module.exports = {
    addUser,
    loginUser,
    verifyOtp
};
