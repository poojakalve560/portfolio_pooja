from pathlib import Path
import streamlit as st
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import (accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, average_precision_score, confusion_matrix, ConfusionMatrixDisplay)

st.set_page_config(page_title="Email Spam Detection", layout="wide")
st.title("Email Spam Detection")
st.caption("Synthetic learning dataset — not a production email filter.")

data_path = Path(__file__).resolve().parent / "data" / "synthetic_emails.csv"
if not data_path.exists():
    st.warning("Sample data is missing. Run: python generate_data.py")
    st.stop()

df = pd.read_csv(data_path)
X_train, X_test, y_train, y_test = train_test_split(
    df["text"], df["label"], test_size=0.20, random_state=42, stratify=df["label"]
)
model = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2), min_df=2, max_features=10_000)),
    ("logistic_regression", LogisticRegression(max_iter=1_000, class_weight="balanced", random_state=42))
])
model.fit(X_train, y_train)
probabilities = model.predict_proba(X_test)[:, 1]

st.sidebar.header("Model settings")
threshold = st.sidebar.slider("Spam classification threshold", 0.05, 0.95, 0.50, 0.05)
predictions = (probabilities >= threshold).astype(int)

accuracy = accuracy_score(y_test, predictions)
precision = precision_score(y_test, predictions, zero_division=0)
recall = recall_score(y_test, predictions, zero_division=0)
f1 = f1_score(y_test, predictions, zero_division=0)
roc_auc = roc_auc_score(y_test, probabilities)
avg_precision = average_precision_score(y_test, probabilities)

cols = st.columns(6)
for col, (label, value) in zip(cols, [
    ("Accuracy", accuracy), ("Precision", precision), ("Recall", recall),
    ("F1-score", f1), ("ROC-AUC", roc_auc), ("Average precision", avg_precision)
]):
    col.metric(label, f"{value:.3f}")

st.subheader("Confusion matrix at selected threshold")
matrix = confusion_matrix(y_test, predictions, labels=[0, 1])
fig, ax = plt.subplots()
ConfusionMatrixDisplay(matrix, display_labels=["Ham", "Spam"]).plot(ax=ax, colorbar=False)
st.pyplot(fig)
tn, fp, fn, tp = matrix.ravel()
st.write({"True negatives": int(tn), "False positives": int(fp),
          "False negatives": int(fn), "True positives": int(tp)})

st.subheader("Try a sample message")
message = st.text_area("Email text", "Congratulations! Claim your free prize now.")
if st.button("Classify message"):
    score = float(model.predict_proba([message])[0, 1])
    prediction = "Spam" if score >= threshold else "Ham (not spam)"
    st.write(f"Prediction: **{prediction}**")
    st.write(f"Spam probability: **{score:.1%}**")

st.warning("This template-based synthetic dataset may make the test metrics look unrealistically strong. Do not present these scores as real-world model performance.")
