from flask import Flask, render_template, request, jsonify
import json
import datetime

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/login", methods=["POST"])
def login():
    username = request.form.get("username")
    password = request.form.get("password")

    
    with open("honeypot_log.txt", "a") as f:
        f.write(f"{datetime.datetime.now()} - LOGIN ATTEMPT: Username={username}, Password={password}\n")

    return render_template("dashboard.html")

@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")

@app.route("/get_student/<id>")
def get_student(id):
    with open("students.json", "r") as file:
        students = json.load(file)
    for student in students:
        if student["id"] == id:
            log_access(id)
            return jsonify(student)
    return jsonify({"error": "Student not found"}), 404

@app.route("/log", methods=["POST"])
def log_event():
    data = request.json
    with open("honeypot_log.txt", "a") as f:
        f.write(f"{datetime.datetime.now()} - ACTION: {data['action']} | TARGET: {data['target']}\n")
    return jsonify({"status": "logged"}), 200

def log_access(student_id):
    with open("honeypot_log.txt", "a") as f:
        f.write(f"{datetime.datetime.now()} - Viewed Student: {student_id}\n")

if __name__ == "__main__":
    app.run(debug=True)
