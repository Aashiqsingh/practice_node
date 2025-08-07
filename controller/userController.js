const userModel = require('../model/userModel');

const addUser = async(req,res)=>{
    const user = await userModel.create({
        ...req.body,
        status:'pending'
    });
    if(user){
        res.json({
            message:'User added successfully',
            data:user
        })
    }
    else{
        res.json({
            message:'User not added',
            data:null
        })
    }
}

const loginUser = async(req,res)=>{
    
    const {email} = req.body;

    const user = await userModel.findOne({email});
    if(user.status === 'pending'){
        res.json({
            message:'User not verified',
            data:null
        })
    }
    else{
        res.json({
            message:'User Login successfully',
            data:user
        })
    }
}

module.exports = {
    addUser,
    loginUser
}