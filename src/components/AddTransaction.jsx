import { useState, useContext, useCallback } from "react";
import { GlobalContext } from "../context/GlobalState";

export default function AddTransaction() {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const { addTransaction } = useContext(GlobalContext);

  const submitHandler = useCallback(
    (e) => {
      e.preventDefault();

      if (!text || !amount) return;

      addTransaction({
        text,
        amount: +amount,
      });

      setText("");
      setAmount("");
    },
    [text, amount]
  );

  return (
    <>
      <h3>Add new transaction</h3>
      <form onSubmit={submitHandler}>
        <div className="form-control">
          <label>Text</label>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter detail"
          />
        </div>

        <div className="form-control">
          <label>Amount (+ income, - expense)</label>
          <input
            value={amount}
            type="number"
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
        </div>

        <button className="btn">Add Transaction</button>
      </form>
    </>
  );
}
