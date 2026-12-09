import { useState } from "react";
import { NotificationContext } from "./NotificationContext";

const initialState = {
  show: false,
  message: "",
};

let timeoutID = null;

export const NotificationProvider = ({ children }) => {
  const [state, setState] = useState(initialState);

  const clear = () => {
    setState(initialState);
  };

  const notify = (message = "") => {
    clearTimeout(timeoutID);
    setState({ show: true, message });
    timeoutID = setTimeout(clear, 5_000);
  };

  return (
    <NotificationContext.Provider value={{ ...state, notify }}>
      {children}
    </NotificationContext.Provider>
  );
};
