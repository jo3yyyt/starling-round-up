const mockAccount = {
    accountUid: "demo-account-001",
    accountName: "Everyday Account",
    currency: "GBP",
    balance: 245080
};

const mockTransactions = [
    {
        id: "transaction-001",
        merchant: "Tesco",
        amount: 435,
        currency: "GBP",
        direction: "OUTGOING",
        date: "2026-11-03"
    },
    {
        id: "transaction-002",
        merchant: "Coffee Shop",
        amount: 520,
        currency: "GBP",
        direction: "OUTGOING",
        date: "2026-11-04"
    },
    {
        id: "transaction-003",
        merchant: "Transport",
        amount: 87,
        currency: "GBP",
        direction: "OUTGOING",
        date: "2026-11-05"
    }
];

const mockSavingsGoal = {
    savingsGoalUid: "demo-goal-001",
    name: "Holiday Savings",
    currency: "GBP",
    totalSaved: 12500
};

module.exports = {
    mockAccount,
    mockTransactions,
    mockSavingsGoal
};
