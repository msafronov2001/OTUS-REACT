import {
    Container,
    Row,
    Col,
    Card,
} from 'react-bootstrap';

const HomePage = () => {
    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={8}>
                    <Card className="shadow border-0 rounded-4 p-5 text-center">
                        <h1>
                            Добро пожаловать
                        </h1>

                        <p>
                            Узнавайте интересные
                            факты о кошках
                        </p>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default HomePage;