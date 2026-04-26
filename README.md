# Smart-Insurance-Claim-Recommender
A full-stack web app that predicts insurance claim costs and recommends a coverage plan using a machine learning model trained on real insurance data.
You fill in your age, BMI, and smoking status — the ML model runs a linear regression and tells you roughly what your claim amount might look like, then maps that to a Basic, Silver, or Gold plan recommendation.

# What's inside
```
├── Frontend/          # React + Vite + Tailwind
│   └── src/
│       ├── components/   # Navbar, Footer, ClaimForm, etc.
│       ├── pages/        # Home, Dashboard, Recommendations, etc.
│       └── utils/api.js  # API calls to the backend
│
├── backend/           # Node.js + Express REST API
│   ├── controllers/   # claimController (spawns Python script)
│   ├── routes/        # /api/claim
│   └── server.js
│
└── ml/                # Python ML pipeline
    └── main.py        # Train + predict via CLI
```
## Tech Stack
 
| Layer    | Tech                              |
|----------|-----------------------------------|
| Frontend | React 18, React Router, Recharts, Tailwind CSS, Vite |
| Backend  | Node.js, Express, CORS            |
| ML       | Python, scikit-learn, pandas, NumPy, joblib |

### 1. Clone the repo
 
```bash
git clone https://github.com/YOUR_USERNAME/smart-insurance-claim-recommender.git
cd smart-insurance-claim-recommender
```
 
---
 
### 2. Set up the ML model
 
```bash
cd ml
pip install -r requirements.txt
```
 
Point the script at your dataset by setting an environment variable:
 
```bash
# Windows
set DATASET_DIR=C:\path\to\your\insurance-data
 
# Mac/Linux
export DATASET_DIR=/path/to/your/insurance-data
```
 
Train the model (this saves `ml/model.pkl`):
 
```bash
python main.py train
```
 
Test a prediction manually:
 
```bash
echo '{"age": 35, "bmi": 26.5, "smoker": 0}' | python main.py predict
```
 
---
 
### 3. Run the backend
 
```bash
cd backend
npm install
cp .env.example .env   # edit if needed
npm run dev
```
 
The API will be running at `http://localhost:5000`.
 
---
 
### 4. Run the frontend
 
```bash
cd Frontend
npm install
npm run dev
```
 
Open `http://localhost:5173` in your browser.
 
---
 
## API
 
### `POST /api/claim/predict`
 
**Request body:**
```json
{
  "age": 35,
  "bmi": 26.5,
  "smoker": 0
}
```
 
**Response:**
```json
{
  "predictedClaim": 8432,
  "recommendedPlan": "Basic Plan"
}
```
 
**Plan thresholds:**
- `< $10,000` → Basic Plan
- `$10,000 – $20,000` → Silver Plan
- `> $20,000` → Gold Plan
---
 
### `GET /health`
 
Returns `{ "status": "ok" }` — useful for checking if the server is up.
 
---

## How the prediction works
 
The ML model is a simple **Linear Regression** trained on three features:
 
- `age` — the claimant's age
- `bmi` — body mass index
- `smoker` — 0 (non-smoker) or 1 (smoker)
The target variable is `charges` (medical insurance cost). The model is trained once and saved as `ml/model.pkl`. The Express backend spawns a Python subprocess each time a prediction request comes in, passing the user's inputs via stdin and reading the JSON output.

## Dataset
 
This project uses the [Medical Cost Personal Datasets](https://www.kaggle.com/datasets/mirichoi0218/insurance) from Kaggle. The dataset is **not included** in this repo — download it separately and point `DATASET_DIR` at the folder containing `insurance.csv`.


 ## Author
 
Built by Anshi Xalxo
