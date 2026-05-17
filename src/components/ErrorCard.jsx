import { Alert } from 'react-bootstrap';

function ErrorCard({ message }) {
    return (
        <Alert
            variant="danger"
            className="mt-3"
        >
            {message}
        </Alert>
    );
}

export default ErrorCard;