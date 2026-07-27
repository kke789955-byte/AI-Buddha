import { useState } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {
    if (!question.trim()) {
      setAnswer("請先輸入想詢問的問題。");
      return;
    }

    setAnswer(`你詢問的是：「${question}」

目前 AI 後端尚未連接，下一步我們會加入真正的佛經問答功能。`);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🪷</div>
        <h1>AI 智慧佛經助手</h1>
        <p>以科技親近佛法，從經典中尋找智慧</p>
      </header>

      <main className="main">
        <section className="chat-card">
          <h2>阿彌陀佛 🙏</h2>
          <p className="description">
            請輸入你想了解的佛經內容、佛學概念或生活問題。
          </p>

          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="例如：心經中的「色即是空」是什麼意思？"
            rows="5"
          />

          <div className="button-group">
            <button className="voice-button" type="button">
              🎤 語音輸入
            </button>

            <button
              className="send-button"
              type="button"
              onClick={handleSubmit}
            >
              💬 送出問題
            </button>
          </div>
        </section>

        <section className="sutra-section">
          <h2>熱門佛經</h2>

          <div className="sutra-grid">
            <button onClick={() => setQuestion("請介紹《心經》")}>
              <span>📖</span>
              <strong>心經</strong>
              <small>般若智慧與空性思想</small>
            </button>

            <button onClick={() => setQuestion("請介紹《金剛經》")}>
              <span>📜</span>
              <strong>金剛經</strong>
              <small>破除執著，認識真實</small>
            </button>

            <button onClick={() => setQuestion("請介紹《法華經》")}>
              <span>🌸</span>
              <strong>法華經</strong>
              <small>一乘佛法與成佛思想</small>
            </button>

            <button onClick={() => setQuestion("請介紹《阿彌陀經》")}>
              <span>🙏</span>
              <strong>阿彌陀經</strong>
              <small>淨土信仰與念佛法門</small>
            </button>
          </div>
        </section>

        <section className="answer-card">
          <h2>AI 回答</h2>

          <div className="answer-content">
            {answer || "回答將顯示在這裡。"}
          </div>
        </section>
      </main>

      <footer>
        <p>AI 智慧佛經語音助理平台</p>
        <p>本平台內容僅供學習與參考</p>
      </footer>
    </div>
  );
}

export default App;