const mongoose=require("mongoose");

mongoose.connect("mongodb://localhost:27017/paytm");

const user_schema=mongoose.Schema({
    username: String,
    firstName: String,
    lastName: String,
    password: String,
});


const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, // Reference to User model
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        required: true
    }
});
const User=mongoose.model('User',user_schema);
const Account = mongoose.model('Account', accountSchema);

module.exports={
    User,   Account
};
