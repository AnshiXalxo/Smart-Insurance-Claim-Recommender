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
