from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

tasks = []

@app.route("/tasks", methods=["GET", "POST"])
def handle_tasks():
    if request.method == "POST":
        data = request.get_json()
        task = {"id": len(tasks) + 1, "title": data.get("title", "")}
        tasks.append(task)
        return jsonify(task), 201

    return jsonify(tasks)

if __name__ == "__main__":
    app.run(host="0.0.0.0" , port=5000 , debug=True)
