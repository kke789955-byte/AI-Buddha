import { useState } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    const cleanQuestion = question.trim();

    if (!cleanQuestion) {
      setAnswer("");
      setError("請先輸入想詢問的問題。");
      return;
    }

    setLoading(true);
    setAnswer("");
    setError("");

    try {
      const response = await fetch(
        "https://exports-banners-congratulations-continues.trycloudflare.com/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            question: cleanQuestion
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "伺服器回傳錯誤。"
        );
      }

      setAnswer(data.answer);
    } catch (err) {
      console.error(err);

      setError(
        "無法取得 AI 回答，請確認 Flask 後端與 Ollama 已經啟動。"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !loading
    ) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const selectQuestion = (text) => {
    if (!loading) {
      setQuestion(text);
      setAnswer("");
      setError("");
    }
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
            onChange={(event) =>
              setQuestion(event.target.value)
            }
            onKeyDown={handleKeyDown}
            placeholder="例如：心經中的「色即是空」是什麼意思？"
            rows="5"
            disabled={loading}
          />

          <div className="button-group">
            <button
              className="voice-button"
              type="button"
              disabled={loading}
            >
              🎤 語音輸入
            </button>

            <button
              className="send-button"
              type="button"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading
                ? "⏳ AI 正在回答..."
                : "💬 送出問題"}
            </button>
          </div>
        </section>

        <section className="sutra-section">
          <h2>熱門佛經</h2>

          <div className="sutra-grid">
            <button
              type="button"
              disabled={loading}
              onClick={() =>
                selectQuestion("請介紹《心經》")
              }
            >
              <span>📖</span>
              <strong>心經</strong>
              <small>般若智慧與空性思想</small>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                selectQuestion("請介紹《金剛經》")
              }
            >
              <span>📜</span>
              <strong>金剛經</strong>
              <small>破除執著，認識真實</small>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                selectQuestion("請介紹《法華經》")
              }
            >
              <span>🌸</span>
              <strong>法華經</strong>
              <small>一乘佛法與成佛思想</small>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                selectQuestion("請介紹《阿彌陀經》")
              }
            >
              <span>🙏</span>
              <strong>阿彌陀經</strong>
              <small>淨土信仰與念佛法門</small>
            </button>
          </div>
        </section>

        <section className="answer-card">
          <h2>AI 回答</h2>

          <div className="answer-content">
            {loading && (
              <div className="loading-message">
                <div className="spinner"></div>

                <div>
                  <strong>AI 正在閱讀佛經資料</strong>
                  <p>
                    本機模型第一次載入可能需要較長時間，
                    請稍候。
                  </p>
                </div>
              </div>
            )}

            {!loading && error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {!loading && !error && answer && (
              <div className="ai-answer">
                {answer}
              </div>
            )}

            {!loading && !error && !answer && (
              <div className="answer-placeholder">
                回答將顯示在這裡。
              </div>
            )}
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