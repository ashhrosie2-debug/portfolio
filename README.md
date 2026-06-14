# Ayesha Khalid — Portfolio Website

## Setup & Run

### 1. Install dependencies
```
pip install -r requirements.txt
```

### 2. Set up Gmail App Password (for contact form)

1. Go to your Google Account → Security
2. Enable **2-Step Verification** (if not already)
3. Search for **"App Passwords"**
4. Create one → Select "Mail" → Copy the 16-character password

### 3. Add your App Password to app.py

Open `app.py` and replace:
```python
app.config['MAIL_PASSWORD'] = 'YOUR_APP_PASSWORD_HERE'
```
With your actual 16-character app password (no spaces).

### 4. Add your project screenshots (optional)

Drop your screenshots into `static/images/` and update `index.html`
project cards to use `<img>` tags instead of the placeholder divs.

### 5. Run the app
```
python app.py
```

Open browser → http://127.0.0.1:5000

## Project Structure
```
portfolio/
├── app.py                  # Flask app
├── requirements.txt
├── README.md
├── templates/
│   └── index.html          # Main page
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        └── hero.jpg        # Your character image
```
