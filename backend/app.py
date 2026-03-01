from flask import Flask, request, jsonify
from flask_cors import CORS
from huggingface_hub import InferenceClient
import os
from dotenv import load_dotenv
import traceback

# Load environment variables
load_dotenv()

HF_API_TOKEN = os.getenv("HF_API_TOKEN")

if not HF_API_TOKEN:
    print("❌ HF_API_TOKEN missing in .env")
else:
    print("✅ HuggingFace token loaded")

# ✅ Groq provider — fast, free, uses your HF token (no separate Groq key needed)
client = InferenceClient(
    provider="groq",
    api_key=HF_API_TOKEN
)
MODEL = "meta-llama/Llama-3.3-70B-Instruct"

app = Flask(__name__)
CORS(app)


@app.route("/process", methods=["POST"])
def process():
    try:
        data = request.get_json()
        print("Received:", data)

        if not data:
            return jsonify({"error": "Invalid JSON"}), 400

        text = data.get("text", "")
        tool = data.get("tool", "")

        if not text or not tool:
            return jsonify({"error": "Missing text or tool"}), 400

        if tool == "summarize":
            prompt = f"Summarize this text in a few sentences:\n{text}"
        elif tool == "explain":
            prompt = f"Explain this code in simple terms:\n{text}"
        elif tool == "quiz":
            prompt = f"Generate 3 quiz questions with answers based on this text:\n{text}"
        else:
            return jsonify({"error": "Invalid tool"}), 400

        result = client.chat_completion(
            model=MODEL,
            messages=[
                {"role": "user", "content": prompt}
            ],
            max_tokens=300
        )

        reply = result.choices[0].message.content
        return jsonify({"result": reply})

    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": repr(e)}), 500


@app.route("/health")
def health():
    return jsonify({"status": "running"})


if __name__ == "__main__":
    print("🚀 Flask running at http://127.0.0.1:5000")
    app.run(debug=True)