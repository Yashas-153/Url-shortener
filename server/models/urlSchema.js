const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
    {   
        originalUrl: {
            type: String,
            required: true,
        },
        shortCode: {
            type: String,
            required: false,
            unique: true,
            index: true,
        },
        clicks: { type: Number, default: 0 },
        createdAt: { type: Date, default: Date.now},
        expiresAt: { type: Date, default: () => Date.now() + 30 * 24 * 60 * 60 * 1000 },
        user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    },
    { versionKey: false }
);

module.exports = mongoose.model("URL", urlSchema);