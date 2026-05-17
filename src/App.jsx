import "./styles/App.css";

import { useState } from "react";
import axios from "axios";
import { Routes, Route } from "react-router-dom";

import FactCard from "./components/FactCard";
import ErrorCard from "./components/ErrorCard";

import { NavBar } from "./components/NavBar";
import HomePage from "./components/HomePage";
import Login from "./components/Login";
import Register from "./components/Register";
import Page404 from "./components/Page404";

import { useSelector } from 'react-redux';

import {
  Container,
  Card,
  Button,
  Spinner,
    Alert,
    Fade,
} from 'react-bootstrap';



function App() {
    const [fact, setFact] = useState(null);
    const [error, setError] = useState(null);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const delay = (ms) => new Promise((res) => setTimeout(res, ms));

    const { isAuthenticated } = useSelector(state => state.auth);


    const addMessage = (text) => {
        setMessages(prev => [
            ...prev,
            {
                text: text,
                timestamp: new Date()
            }
        ]);
    };

    const shouldFail = (chance = 0.3) => {
        return Math.random() < chance; 
    };

    const fetchFact = async (url) => {
        setLoading(true);
        setError(null);
        setFact(null);
        setMessages([]);

        addMessage("🚀 Запрос отправлен...");

        try {
            if (isAuthenticated == false) {
                throw new Error("Access error");
            }


            if (shouldFail(0.1)) {
                throw new Error("Simulated network error");
            }

            const response = await axios.get(url);

            addMessage("📡 Ответ получен");

            await delay(600);

            let fact = response.data.fact;

            if (shouldFail(0.3)) {
                fact = null;
            }

            if (!fact) {
                throw new Error("not_found");
            }

            if (shouldFail(0.2)) {
                throw new Error("Simulated processing error");
            }

            addMessage("✅ Данные обработаны");

            await delay(600);

            setFact(fact);

        } catch (err) {
            await delay(500);

            addMessage("❌ Ошибка запроса");
            if (err.message.includes("network")) {
                setError("🌐 Сетевая ошибка");
            } else if (err.message.includes("processing")) {
                setError("⚙️ Ошибка обработки данных");
            } else if (err.message.includes("Access")) {
                setError("❌ Ошибка доступа");
            } else if (err.response) {
                setError(`🔍 Ошибка сервера: ${err.response.status}`);
            } else if (err.message.includes("not_found")) {
                setError("🔍 Факт не найден");
            } else {
                setError("Что-то пошло не так");
            }
        } finally {
            setLoading(false);
        }


    };

    return (
        <>
            <NavBar />

            <Routes>
                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="*"
                    element={<Page404 />}
                />
            </Routes>

            <Container className="py-5">
                <Card className="shadow border-0 rounded-4 p-4">
                    <h1 className="text-center mb-4">
                        Факты о 🐱
                    </h1>

                    <Button
                        variant="primary"
                        onClick={() => fetchFact("https://catfact.ninja/fact")}
                    >
                        Получить факт
                    </Button>

                    {!isAuthenticated && (
                        <Alert
                            variant="warning"
                            className="mt-3"
                        >
                            Необходимо войти
                        </Alert>
                    )}

                    {loading && (
                        <div className="text-center mt-4">
                            <Spinner animation="border" />
                        </div>
                    )}

                    <div className="text-center mt-4">
                        <div className="log-container">
                            {messages.map((msg, i) => (
                                <Fade in={true} timeout={800} key={i}>
                                    <div
                                        className="log-item alert alert-info shadow-sm mb-2 rounded-3 d-flex align-items-center"
                                        style={{ animation: 'slideIn 0.5s ease-out' }}
                                    >
                                        <span className="me-2">
                                            <i className="bi bi-chat-left-text-fill text-primary"></i>
                                        </span>
                                        <span className="flex-grow-1 text-start">{msg.text}</span>
                                        <small className="text-muted ms-2">
                                            {msg.timestamp.toLocaleTimeString()}
                                        </small>
                                    </div>
                                </Fade>
                            ))}
                        </div>
                    </div>

                    {fact && (
                        <FactCard text={fact} />
                    )}

                    {error && (
                        <ErrorCard message={error} />
                    )}
                </Card>
            </Container>
        </>
    );
}

export default App;