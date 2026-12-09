import { createContext, useContext, useState } from "react";

const initialState = {
  show: false,
  message: "",
  notify: (message = "") => {},
};

let timeoutID = null;

export const NotificationContext = createContext(initialState);

export const NotificationProvider = ({ children }) => {
  const [state, setState] = useState(initialState);

  const clear = () => {
    setState(() => ({
      show: false,
      message: "",
    }));
  };
  const notify = (message = "") => {
    clearTimeout(timeoutID);

    setState(() => ({
      show: true,
      message,
    }));
    timeoutID = setTimeout(() => clear(), 5_000);
  };

  return (
    <NotificationContext.Provider value={{ ...state, notify }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx)
    throw new Error(
      "useNotification must be used within a NotificationProvider",
    );

  return ctx;
};
