import "../styles/App.css";

function ErrorCard({ message }) {
    return <div className="card error-card">{message}</div>;
}

export default ErrorCard;