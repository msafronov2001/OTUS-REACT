import { Link } from 'react-router-dom';

import {
    Container,
    Button,
} from 'react-bootstrap';

const Page404 = () => {
    return (
        <Container className="text-center py-5">
            <h1 className="display-1">
                404
            </h1>

            <p className="lead">
                Страница не найдена
            </p>

            <Button
                as={Link}
                to="/"
            >
                На главную
            </Button>
        </Container>
    );
};

export default Page404;