import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [savingsGoal, setSavingsGoal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [roundUpData, setRoundUpData] = useState(null);
  const [transferMessage, setTransferMessage] = useState("");
  const [transferred, setTransferred] = useState(false);

  const formatPounds = (amountInPence) => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(amountInPence / 100);
  };

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [accountResponse, transactionsResponse, savingsResponse, roundUpResponse] =
          await Promise.all([
            fetch("http://localhost:3000/api/account"),
            fetch("http://localhost:3000/api/transactions"),
            fetch("http://localhost:3000/api/savings-goal"),
            fetch("http://localhost:3000/api/round-ups")
          ]);

        if (
          !accountResponse.ok ||
          !transactionsResponse.ok ||
          !savingsResponse.ok ||
          !roundUpResponse.ok
        ) {
          throw new Error("Failed to fetch dashboard data.");
        }

        const accountData = await accountResponse.json();
        const transactionsData = await transactionsResponse.json();
        const savingsData = await savingsResponse.json();
        const roundUpData = await roundUpResponse.json();

        setAccount(accountData);
        setTransactions(transactionsData);
        setSavingsGoal(savingsData);
        setRoundUpData(roundUpData);
      } catch (err) {
        console.error(err);
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  async function handleTransfer() {
  try {
    setTransferMessage("Processing transfer...");

    const response = await fetch(
      "http://localhost:3000/api/savings-goal/transfer",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    setSavingsGoal(data.savingsGoal);
    setTransferred(true);
    setTransferMessage(data.message);
  } catch (error) {
    setTransferMessage(error.message);
  }
}

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }


return (
  <div className="dashboard">
    <header className="topbar">
      <h1>starling.</h1>
      <span>Round-Up Savings</span>
    </header>

    <main className="main-content">
      <section className="welcome">
        <p className="eyebrow">YOUR MONEY, YOUR GOALS</p>
        <h2>Good to see you!</h2>
        <p>Here's an overview of your account.</p>
      </section>

      <section className="account-card">
        <p>EVERYDAY ACCOUNT</p>
        <h2>{account.accountName}</h2>
        <span>Available balance</span>
        <h1>{formatPounds(account.balance)}</h1>
      </section>

      <section className="panel">
        <h2>Recent transactions</h2>

        {transactions.map((transaction) => (
          <div className="transaction" key={transaction.id}>
            <div>
              <strong>{transaction.merchant}</strong>
              <small>{transaction.date}</small>
            </div>
            <strong>{formatPounds(transaction.amount)}</strong>
          </div>
        ))}
      </section>

      <section className="panel">
        <h2>Weekly round-ups</h2>
        <p className="description">
          Your spare change, saved automatically.
        </p>

        {roundUpData.transactions.map((transaction) => (
          <div className="transaction" key={transaction.id}>
            <span>{transaction.merchant}</span>
            <strong>
              +{formatPounds(transaction.roundUpAmount)}
            </strong>
          </div>
        ))}

        <div className="total-row">
          <span>Total to save</span>
          <h2>{formatPounds(roundUpData.totalRoundUp)}</h2>
        </div>

        <button
          className="save-button"
          onClick={handleTransfer}
          disabled={transferred || roundUpData.totalRoundUp <= 0}
        >
          {transferred
            ? "Already transferred"
            : `Save ${formatPounds(roundUpData.totalRoundUp)}`}
        </button>

        {transferMessage && (
          <p className="transfer-message">{transferMessage}</p>
        )}
      </section>

      <section className="savings-card">
        <p>YOUR SAVINGS GOAL</p>
        <h2>{savingsGoal.name}</h2>
        <h1>{formatPounds(savingsGoal.totalSaved)}</h1>
        <span>Total saved so far</span>
      </section>
    </main>
  </div>
);
}

export default App;
