import { useState } from "react";
import ChatBox from "./ChatBox";
import "./App.css";

export default function App() {
  const [apiKey, setApiKey] = useState("");
  const [started, setStarted] = useState(false);

  if (!started) {
    return (
      <div className="app">
        <div className="setup">
          <div className="logo">&#x2764;&#xFE0F;</div>
          <h1>Heart Cath Chat</h1>
          <p>
            A friendly chatbot to help you understand heart catheterization.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (apiKey.trim()) setStarted(true);
            }}
          >
            <label htmlFor="apikey">Enter your OpenAI API key to begin:</label>
            <input
              id="apikey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
            />
            <button type="submit" disabled={!apiKey.trim()}>
              Start Chatting
            </button>
          </form>
          <p className="note">
            Your key is only used in your browser and is never stored or sent
            anywhere else.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header>
        <span className="header-icon">&#x2764;&#xFE0F;</span>
        <h1>Heart Cath Chat</h1>
      </header>
      <ChatBox apiKey={apiKey} />
    </div>
  );
}
