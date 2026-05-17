import {
    Navbar,
    Nav,
    Container,
    Button,
} from 'react-bootstrap';

import { LinkContainer } from 'react-router-bootstrap';

import {
    useDispatch,
    useSelector,
} from 'react-redux';

import { logout } from '../store/authSlice';

const NavBar = () => {
    const dispatch = useDispatch();

    const { isAuthenticated, user } =
        useSelector((state) => state.auth);

    return (
        <Navbar
            bg="dark"
            variant="dark"
            expand="lg"
        >
            <Container>
                <LinkContainer to="/">
                    <Navbar.Brand>
                        Cat Facts
                    </Navbar.Brand>
                </LinkContainer>

                <Navbar.Toggle />

                <Navbar.Collapse>
                    <Nav className="ms-auto align-items-center gap-2">
                        <LinkContainer to="/">
                            <Nav.Link>
                                Главная
                            </Nav.Link>
                        </LinkContainer>

                        {!isAuthenticated ? (
                            <>
                                <LinkContainer to="/login">
                                    <Nav.Link>
                                        Вход
                                    </Nav.Link>
                                </LinkContainer>

                                <LinkContainer to="/register">
                                    <Nav.Link>
                                        Регистрация
                                    </Nav.Link>
                                </LinkContainer>
                            </>
                        ) : (
                            <>
                                <Navbar.Text>
                                    {user?.name}
                                </Navbar.Text>

                                <Button
                                    variant="outline-light"
                                    onClick={() => {
                                        console.log('logout click');
                                        dispatch(logout());
                                    }}
                                >
                                    Выйти
                                </Button>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export { NavBar };