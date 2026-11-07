function calculateRoundUps(transactions) {
    const roundedTransactions = transactions
        .filter((transaction) => transaction.direction === "OUTGOING")
        .map((transaction) => {
            const remainder = transaction.amount % 100;

            const roundUpAmount = (100 - remainder) % 100;

            return {
                ...transaction,
                roundUpAmount
            };
        });

    const totalRoundUp = roundedTransactions.reduce(
        (total, transaction) => total + transaction.roundUpAmount,
        0
    );

    return {
        transactions: roundedTransactions,
        totalRoundUp
    };
}

module.exports = { calculateRoundUps };
