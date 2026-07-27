from pathlib import Path
import re

import ollama


DATA_FOLDER = Path(__file__).resolve().parent.parent / "data"
MODEL_NAME = "qwen3:4b"


def load_documents():
    documents = []

    if not DATA_FOLDER.exists():
        DATA_FOLDER.mkdir(parents=True, exist_ok=True)
        return documents

    for file_path in DATA_FOLDER.glob("*.txt"):
        try:
            content = file_path.read_text(
                encoding="utf-8-sig"
            ).strip()

            if not content:
                continue

            documents.append({
                "title": file_path.stem,
                "content": content
            })

        except UnicodeDecodeError:
            print(
                f"無法讀取 {file_path.name}，"
                "請確認檔案使用 UTF-8 編碼。"
            )

        except OSError as error:
            print(
                f"讀取 {file_path.name} 時發生錯誤：{error}"
            )

    return documents


def clean_text(text):
    return re.sub(
        r"[\s，。！？；：、,.!?;:「」『』《》()（）]",
        "",
        text.lower()
    )


def create_keywords(question):
    cleaned_question = clean_text(question)
    keywords = set()

    for length in range(2, 5):
        for index in range(
            len(cleaned_question) - length + 1
        ):
            keyword = cleaned_question[
                index:index + length
            ]
            keywords.add(keyword)

    return keywords


def calculate_score(question, document):
    cleaned_question = clean_text(question)
    cleaned_title = clean_text(document["title"])
    cleaned_content = clean_text(document["content"])

    score = 0

    if cleaned_title in cleaned_question:
        score += 100

    if cleaned_question in cleaned_title:
        score += 100

    keywords = create_keywords(question)

    for keyword in keywords:
        if keyword in cleaned_title:
            score += 10

        if keyword in cleaned_content:
            score += len(keyword)

    return score


def search_knowledge_base(question):
    documents = load_documents()

    if not documents:
        return None

    best_document = None
    best_score = 0

    for document in documents:
        score = calculate_score(
            question,
            document
        )

        if score > best_score:
            best_score = score
            best_document = document

    if best_score < 4:
        return None

    return best_document


def generate_ai_answer(question, document):
    prompt = f"""
你是一位佛經知識助理。

請根據下面提供的佛經資料回答使用者問題。

回答規則：
1. 使用繁體中文。
2. 使用國中生容易理解的方式。
3. 回答要簡潔清楚。
4. 不要捏造資料中沒有的內容。
5. 如果資料不足，要直接說資料不足。
6. 不要輸出思考過程。
7. 最後標示資料來源。

使用者問題：
{question}

佛經資料名稱：
{document["title"]}

佛經資料內容：
{document["content"]}
"""

    try:
        response = ollama.chat(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            options={
                "temperature": 0.3
            }
        )

        answer = response["message"]["content"].strip()

        if not answer:
            return "AI 沒有產生回答，請重新詢問。"

        return answer

    except ollama.ResponseError as error:
        return (
            "Ollama 回應錯誤："
            f"{error}"
        )

    except ConnectionError:
        return (
            "無法連接 Ollama。"
            "請確認 Ollama 已經啟動。"
        )

    except Exception as error:
        return (
            "本機 AI 發生錯誤："
            f"{error}"
        )


def ask_ai(question):
    question = question.strip()

    if not question:
        return "請輸入問題。"

    result = search_knowledge_base(question)

    if result is None:
        return (
            f"目前知識庫中找不到與「{question}」"
            "明確相關的佛經資料。"
        )

    return generate_ai_answer(
        question,
        result
    )