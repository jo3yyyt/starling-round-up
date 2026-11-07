const express = require("express");
const cors = require("cors");
const { calculateRoundUps } = require("./roundUp");

const {
    mockAccount,
    mockTransactions,
    mockSavingsGoal
} = require("./mockData");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Starling Round-Up API is running!");
});

app.get("/api/account", (req, res) => {
    res.json(mockAccount);
});

app.get("/api/transactions", (req, res) => {
    res.json(mockTransactions);
});

app.get("/api/savings-goal", (req, res) => {
    res.json(mockSavingsGoal);
});

app.get("/api/round-ups", (req, res) => {
    const result = calculateRoundUps(mockTransactions);
    res.json(result);
});

let hasTransferred = false;

app.post("/api/savings-goal/transfer", (req, res) => {
    if (hasTransferred) {
        return res.status(409).json({
            message: "This week's round-ups have already been transferred."
        });
    }

    const result = calculateRoundUps(mockTransactions);
    const amountToTransfer = result.totalRoundUp;

    if (amountToTransfer <= 0) {
        return res.status(400).json({
            message: "There is no round-up amount to transfer."
        });
    }

    mockSavingsGoal.totalSaved += amountToTransfer;
    hasTransferred = true;

    res.json({
        message: "Round-ups successfully transferred!",
        amountTransferred: amountToTransfer,
        savingsGoal: mockSavingsGoal
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

