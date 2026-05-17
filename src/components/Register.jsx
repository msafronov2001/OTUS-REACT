import { useState } from 'react';

import {
    Container,
    Row,
    Col,
    Card,
    Form,
    Button,
    Alert,
} from 'react-bootstrap';

import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register } from '../store/authSlice';

const Register = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [name, setName] =
        useState('');

    const [email, setEmail] =
        useState('');

    const [password, setPassword] =
        useState('');

    const [error, setError] =
        useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(
            'submit register'
        );

        if (
            !name ||
            !email ||
            !password
        ) {
            console.log(
                'validation error'
            );

            setError('Заполните поля');

            return;
        }

        dispatch(
            register({
                user: {
                    name: name, email: email
                },
                token: 'token',
            })
        );

        navigate('/');
    };

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={6}>
                    <Card className="shadow border-0 rounded-4 p-4">
                        <h2 className="mb-4 text-center">
                            Регистрация
                        </h2>

                        {error && (
                            <Alert variant="danger">
                                {error}
                            </Alert>
                        )}

                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Имя
                                </Form.Label>

                                <Form.Control
                                    type="text"
                                    value={name}
                                    onChange={(e) =>
                                        setName(
                                            e.target.value
                                        )
                                    }
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>
                                    Email
                                </Form.Label>

                                <Form.Control
                                    type="email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label>
                                    Пароль
                                </Form.Label>

                                <Form.Control
                                    type="password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                />
                            </Form.Group>

                            <Button
                                type="submit"
                                className="w-100"
                            >
                                Зарегистрироваться
                            </Button>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Register;