// backend/routes/account.js
const express = require('express');
const { authMiddleware } = require('../middleware');
const { Account } = require('../db');

const router = express.Router();

// Route to get account balance
router.get("/balance", authMiddleware, async (req, res) => {
    try {
        const account = await Account.findOne({ userId: req.userId });

        if (!account) {
            return res.status(404).json({ message: "Account not found" });
        }

        res.json({ balance: account.balance });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// Route to perform a transfer
router.post("/transfer", authMiddleware, async (req, res) => {
    const { amount, to } = req.body;

    if (!amount || !to) {
        return res.status(400).json({ message: "Amount and recipient are required" });
    }

    try {
        // Fetch the sender's account
        const senderAccount = await Account.findOne({ userId: req.userId });

        if (!senderAccount || senderAccount.balance < amount) {
            return res.status(400).json({ message: "Insufficient balance or account not found" });
        }

        // Fetch the recipient's account
        const recipientAccount = await Account.findOne({ userId: to });

        if (!recipientAccount) {
            return res.status(400).json({ message: "Recipient account not found" });
        }

        // Perform the transfer
        senderAccount.balance -= amount;
        recipientAccount.balance += amount;

        await senderAccount.save();
        await recipientAccount.save();

        res.json({ message: "Transfer successful" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

module.exports = router;
