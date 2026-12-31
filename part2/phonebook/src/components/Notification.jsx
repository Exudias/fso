const Notification = ({ text, isError }) => text === null ? null : <div className={"notification" + (isError ? " error" : "")}>{text}</div>;

export default Notification;