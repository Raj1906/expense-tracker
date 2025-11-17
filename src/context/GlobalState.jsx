import { createContext, useReducer } from "react";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  transactions: JSON.parse(localStorage.getItem("expenses")) || [],
};

export const GlobalContext = createContext(initialState);

const AppReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TRANSACTION":
      const added = [...state.transactions, action.payload];
      localStorage.setItem("expenses", JSON.stringify(added));
      return { ...state, transactions: added };

    case "DELETE_TRANSACTION":
      const filtered = state.transactions.filter(
        (t) => t.id !== action.payload
      );
      localStorage.setItem("expenses", JSON.stringify(filtered));
      return { ...state, transactions: filtered };

    default:
      return state;
  }
};

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  const addTransaction = (transaction) => {
    dispatch({
      type: "ADD_TRANSACTION",
      payload: { ...transaction, id: uuidv4() },
    });
  };

  const deleteTransaction = (id) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
  };

  return (
    <GlobalContext.Provider
      value={{
        transactions: state.transactions,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};
