const Notification = ({ messages }) => {
  const listItems = messages.map((message) => (
    <li key={message}>{message}</li>
  ));

  return (
    <div className='notification'>
      <ul className='notification-messages'>
        {listItems}
      </ul>
    </div>
  );
};

export default Notification;
