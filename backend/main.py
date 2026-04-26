"""
Smart Insurance Claim Recommender - Python ML pipeline.

Responsibilities:
1. Load the insurance dataset from disk (CSV located in the Downloads/archive folder).
2. Train a LinearRegression model using scikit-learn with features age, bmi, smoker (0/1).
3. Persist the model to model.pkl.
4. Provide a CLI interface for training and prediction. For prediction the script expects
   a JSON payload via stdin containing { "age": number, "bmi": number, "smoker": 0 or 1 }.
   The script returns a JSON response { "predicted_claim": number }.
"""


from __future__ import annotations

import json
import os
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Dict

import numpy as np
import pandas as pd
from joblib import dump, load
from sklearn.linear_model import LinearRegression

DEFAULT_DATASET_DIR = Path(r"C:\Users\xalxo\Downloads\archive")
DATASET_DIR = Path(os.environ.get("DATASET_DIR", DEFAULT_DATASET_DIR))
DATASET_FILE = DATASET_DIR / "insurance.csv"
MODEL_PATH = Path(__file__).resolve().parent / "model.pkl"

FEATURE_COLUMNS = ["age", "bmi", "smoker"]
TARGET_COLUMN = "charges"


@dataclass
class PredictionRequest:
    age: float
    bmi: float
    smoker: int

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "PredictionRequest":
        try:
            age = float(data["age"])
            bmi = float(data["bmi"])
            smoker_raw = data["smoker"]
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid payload: {exc}") from exc

        smoker = _normalize_smoker(smoker_raw)

        if age <= 0 or bmi <= 0:
            raise ValueError("Age and BMI must be positive numbers.")

        return cls(age=age, bmi=bmi, smoker=smoker)


def _normalize_smoker(value: Any) -> int:
    if isinstance(value, (int, float)):
        return 1 if value > 0 else 0
    if isinstance(value, str):
        cleaned = value.strip().lower()
        return 1 if cleaned in {"1", "yes", "true", "y"} else 0
    if isinstance(value, bool):
        return 1 if value else 0
    raise ValueError("Invalid smoker value; expected boolean-ish or numeric indicator.")


def load_dataset(csv_path: Path = DATASET_FILE) -> pd.DataFrame:
    if not csv_path.exists():
        raise FileNotFoundError(f"Dataset not found at {csv_path}")

    df = pd.read_csv(csv_path)

    missing_columns = [col for col in FEATURE_COLUMNS + [TARGET_COLUMN] if col not in df.columns]
    if missing_columns:
        raise ValueError(f"Dataset is missing required columns: {missing_columns}")

    df = df[FEATURE_COLUMNS + [TARGET_COLUMN]].copy()
    df = df.dropna(subset=FEATURE_COLUMNS + [TARGET_COLUMN])

    df["age"] = pd.to_numeric(df["age"], errors="coerce")
    df["bmi"] = pd.to_numeric(df["bmi"], errors="coerce")
    df["charges"] = pd.to_numeric(df["charges"], errors="coerce")
    df["smoker"] = df["smoker"].apply(_normalize_smoker)

    df = df.dropna(subset=FEATURE_COLUMNS + [TARGET_COLUMN])

    if df.empty:
        raise ValueError("Dataset is empty after cleaning.")

    return df


def train_model(csv_path: Path = DATASET_FILE, model_path: Path = MODEL_PATH) -> LinearRegression:
    df = load_dataset(csv_path)

    X = df[FEATURE_COLUMNS].to_numpy(dtype=float)
    y = df[TARGET_COLUMN].to_numpy(dtype=float)

    model = LinearRegression()
    model.fit(X, y)

    model_path.parent.mkdir(parents=True, exist_ok=True)
    dump(model, model_path)

    return model


def load_model(model_path: Path = MODEL_PATH) -> LinearRegression:
    if model_path.exists():
        try:
            return load(model_path)
        except Exception:
            # If loading fails we retrain from scratch
            return train_model(model_path=model_path)
    return train_model(model_path=model_path)


def predict_claim(age: float, bmi: float, smoker: int, model: LinearRegression | None = None) -> float:
    if model is None:
        model = load_model()

    features = np.array([[float(age), float(bmi), int(smoker)]], dtype=float)
    prediction = model.predict(features)[0]
    return float(max(0.0, prediction))


def _handle_train_command() -> None:
    model = train_model()
    print(json.dumps({"status": "trained", "model_path": str(MODEL_PATH), "coefficients": model.coef_.tolist()}))


def _handle_predict_command(raw_payload: str) -> None:
    if not raw_payload.strip():
        raise ValueError("Empty payload.")

    try:
        payload = json.loads(raw_payload)
    except json.JSONDecodeError as exc:
        raise ValueError(f"Invalid JSON payload: {exc}") from exc

    request = PredictionRequest.from_dict(payload)
    prediction = predict_claim(request.age, request.bmi, request.smoker)

    print(json.dumps({"predicted_claim": round(prediction, 2)}))


def main(argv: list[str]) -> int:
    if not argv:
        cmd = "predict"
    else:
        cmd = argv[0].lower()

    try:
        if cmd == "train":
            _handle_train_command()
        elif cmd == "predict":
            raw_input = sys.stdin.read()
            _handle_predict_command(raw_input)
        else:
            raise ValueError(f"Unknown command '{cmd}'. Use 'train' or 'predict'.")
    except Exception as exc:  # pylint: disable=broad-except
        print(str(exc), file=sys.stderr)
        return 1

    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))


