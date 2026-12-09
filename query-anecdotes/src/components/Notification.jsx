import { useNotification } from "../context/NotificationContext";

const Notification = () => {
  const { message, show } = useNotification();

  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 5,
  };

  if (!show) return null;

  return (
    <div data-testid="notification" style={style}>
      {message}
    </div>
  );
};

export default Notification;
