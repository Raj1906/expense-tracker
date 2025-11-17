import { useContext, useCallback } from "react";
import { GlobalContext } from "../context/GlobalState";

export default function TransactionItem({ transaction }) {
  const { deleteTransaction } = useContext(GlobalContext);

  const deleteHandler = useCallback(() => {
    deleteTransaction(transaction.id);
  }, []);

  return (
    <li className={transaction.amount < 0 ? "minus" : "plus"}>
      {transaction.text}
      <span>₹{transaction.amount}</span>
      <button onClick={deleteHandler} className="delete-btn">x</button>
    </li>
  );
}
