const adminModel = require('../model/adminModel');
const userModel = require('../model/userModel');

const addAdmin = async (req, res) => {
    const admin = await adminModel.create(req.body);
    if (admin) {
        res.json({
            message: 'Admin added successfully',
            data: admin
        })
    }
    else {
        res.json({
            message: 'Admin not added',
            data: null
        })
    }
}

const getPendingUser = async (req, res) => {

    const getallPendingUser = await userModel.find({ status: 'pending' });
    if (getallPendingUser) {
        res.json({
            message: 'All pending users',
            data: getallPendingUser
        })
    }
    else {
        res.json({
            message: 'No pending users',
            data: null
        })
    }
}

const getApprovedUser = async (req, res) => {
    try {
        const {  status } = req.body;

        const givePermision = await userModel.findByIdAndUpdate(req.params.id, { status }, { new: true });

        if (!givePermision) {
            return res.status(404).json({
                message: 'User not found',
                data: null
            });
        }

        res.status(200).json({
            message: 'User permission given',
            data: givePermision
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error',
            error: err.message,
            data: null
        });
    }
};


module.exports = {
    addAdmin,
    getPendingUser,
    getApprovedUser
}