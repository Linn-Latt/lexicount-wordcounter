# LexiCount

A client-side text analytics tool. Paste text and get instant stats — word count, character count, line count, vowel count, sentence count, space count, reading time, most-frequent words, and a unique-words index.

---

## Stack

| Layer | Technology |
|---|---|
| Backend | Python 3, Flask |
| Frontend | Vanilla HTML / CSS / JS |

---

## Running Locally

### 1. Clone the repo

```bash
git clone <repo-url>
cd lexicount-wordcounter
```

### 2. Create and activate a virtual environment

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```powershell
pip install -r requirements.txt
```

### 4. Start the dev server

```powershell
python app.py
```

The app is available at `http://127.0.0.1:5000`.

---

## Running with Docker

### Build the image

```bash
docker build -t lexicount .
```

### Run the container

```bash
docker run -p 5000:5000 --env-file .env lexicount
```

The app is available at `http://localhost:5000`.

---
