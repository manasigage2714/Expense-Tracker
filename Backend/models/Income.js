const mongoose = require("mongoose");

const IncomeSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    },
    icon: { 
        type: String 
    },
    source: { 
        type: String, 
        required: true, 
        trim: true // Recommended to remove accidental whitespace
    },
    amount: { 
        type: Number, 
        required: true 
    },
    date: { 
        type: Date, 
        default: Date.now // Changed from Date.now() to ensure fresh timestamps
    },
}, { timestamps: true });

module.exports = mongoose.model("Income", IncomeSchema);