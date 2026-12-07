const Notification = ({ children }) => {
  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
  };

  return (
    <div style={style} data-testid="notification">
      {children}
    </div>
  );
};

export default Notification;
