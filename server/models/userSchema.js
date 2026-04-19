const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username:{type:String, required:true, unique:true},
        password:{type:String, required:true},
        createdAt: { type: Date, default: Date.now}, // Auto-delete after 30 days
        
    },
    { versionKey: false } // prevents mongoose from adding version key  `__v` to document ;
);

module.exports = mongoose.model("User", userSchema);