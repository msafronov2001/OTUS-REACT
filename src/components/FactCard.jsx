import { Card } from 'react-bootstrap';

function FactCard({ text }) {
    return (
        <Card className="mt-4 shadow-sm border-success">
            <Card.Body>
                <Card.Text>
                    {text}
                </Card.Text>
            </Card.Body>
        </Card>
    );
}

export default FactCard;