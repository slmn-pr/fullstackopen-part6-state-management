import { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";

export default function useNotify() {
  const context = useContext(NotificationContext);
  if (!context)
    throw new Error("useNotify must be used within a NotificationProvider");

  return context;
}
