import { useState } from "react";
import axios from "axios";
import FactCard from "./components/FactCard";
import ErrorCard from "./components/ErrorCard";
import "./styles/App.css";

function App() {
    const [fact, setFact] = useState(null);
    const [error, setError] = useState(null);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const delay = (ms) => new Promise((res) => setTimeout(res, ms));

    const addMessage = (text) => {
        setMessages((prev) => [...prev, text]);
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
            } else if (err.response) {
                setError(`🔍 Ошибка сервера: ${err.response.status}`);
            } else if (err.message.includes("not_found")){
                setError("🔍 Факт не найден");
            } else {
                setError("Что-то пошло не так");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="app-card">

                <h1>Факты о 🐱</h1>

                <div className="buttons">
                    <button
                        className="button success"
                        disabled={loading}
                        onClick={() => fetchFact("https://catfact.ninja/fact")}
                    >
                        Получить факт
                    </button>
                </div>

                {loading && <div className="loader"></div>}

                <div className="log">
                    {messages.map((msg, i) => (
                        <div key={i} className="log-item">
                            {msg}
                        </div>
                    ))}
                </div>

                {fact && <FactCard text={fact} />}
                {error && <ErrorCard message={error} />}

            </div>
        </div>
    );
}

export default App;