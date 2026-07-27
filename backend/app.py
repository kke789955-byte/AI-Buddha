from flask import Flask, jsonify, request
from flask_cors import CORS

from services.ai_service import ask_ai

app = Flask(__name__)
CORS(app)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "success": True,
        "message": "AI Buddha Backend 啟動成功！"
    })


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "success": False,
            "message": "沒有收到 JSON 資料"
        }), 400

    question = data.get("question", "").strip()

    if not question:
        return jsonify({
            "success": False,
            "message": "請輸入問題"
        }), 400

    answer = ask_ai(question)

    return jsonify({
        "success": True,
        "question": question,
        "answer": answer
    })


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )