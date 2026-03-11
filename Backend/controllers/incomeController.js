const User = require("../models/User");
const Income = require("../models/Income");


// Add Income Source
exports.addIncome = async (req, res) => {
    const userId = req.user.id;

    try {
        const { icon, source, amount, date } = req.body;

        if (!source || !amount || !date) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newIncome = new Income({
            userId,
            icon,
            source,
            amount: Number(amount),
            date: new Date(date)
        });

        await newIncome.save();

        res.status(200).json({
            success: true,
            message: "Income added successfully",
            data: newIncome
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};


// Get All Income Sources
exports.getAllIncome = async (req, res) => {
    const userId = req.user.id;

    try {

        const incomes = await Income.find({ userId }).sort({ date: -1 });

        res.status(200).json({
            success: true,
            data: incomes
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};


// Delete Income
exports.deleteIncome = async (req, res) => {
    try {

        const income = await Income.findByIdAndDelete(req.params.id);

        if (!income) {
            return res.status(404).json({ message: "Income not found" });
        }

        res.status(200).json({
            success: true,
            message: "Income deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};


// Download Excel (simple placeholder)
exports.downloadIncomeExcel = async (req, res) => {
    try {

        res.status(200).json({
            success: true,
            message: "Excel download feature coming soon"
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};