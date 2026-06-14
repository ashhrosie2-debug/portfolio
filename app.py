from flask import Flask, render_template, request, jsonify
from flask_mail import Mail, Message
import os

app = Flask(__name__)

# ─── Mail Config ─────────────────────────────────────────────────────────────
# Replace these with your Gmail + App Password (see README.md)
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'donkrosie@gmail.com'
app.config['MAIL_PASSWORD'] = 'YOUR_APP_PASSWORD_HERE'   # <-- see README
app.config['MAIL_DEFAULT_SENDER'] = 'donkrosie@gmail.com'

mail = Mail(app)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/send', methods=['POST'])
def send():
    data = request.get_json()
    name    = data.get('name', '').strip()
    email   = data.get('email', '').strip()
    message = data.get('message', '').strip()

    if not name or not email or not message:
        return jsonify({'ok': False, 'error': 'All fields required'}), 400

    try:
        msg = Message(
            subject=f'Portfolio Contact — {name}',
            recipients=['donkrosie@gmail.com'],
            body=f"From: {name}\nEmail: {email}\n\n{message}"
        )
        mail.send(msg)
        return jsonify({'ok': True})
    except Exception as e:
        return jsonify({'ok': False, 'error': str(e)}), 500

if __name__ == '__main__':
    # This allows the cloud server to dynamically assign a port
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
