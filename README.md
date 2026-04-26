# Smart-Insurance-Claim-Recommender
A full-stack web app that predicts insurance claim costs and recommends a coverage plan using a machine learning model trained on real insurance data.
You fill in your age, BMI, and smoking status — the ML model runs a linear regression and tells you roughly what your claim amount might look like, then maps that to a Basic, Silver, or Gold plan recommendation.

# What's inside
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
