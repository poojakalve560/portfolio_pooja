# Email Spam Detection with Logistic Regression

A binary text-classification project that identifies messages as spam or ham (not spam) using TF-IDF features and Logistic Regression.

## Dashboard preview

![Email Spam Detection Dashboard Preview](dashboard-preview.svg)

The preview shows the current generated-data evaluation output. The perfect scores are caused by template overlap between the train and test sets; this is explicitly not a real-world performance claim. Replace the dataset and re-evaluate before reporting model quality.

## Workflow
1. Generate a labelled synthetic email dataset.
2. Inspect and prepare the text data.
3. Create a stratified train/test split.
4. Convert text to TF-IDF features.
5. Train a Logistic Regression classifier.
6. Evaluate probability scores and classification predictions.
7. Explore classification thresholds in the Streamlit dashboard.

## Evaluation
- Accuracy
- Precision
- Recall
- F1-score
- ROC-AUC
- Average precision
- Confusion matrix: true negatives, false positives, false negatives and true positives

## Run locally
```bash
pip install -r requirements.txt
python generate_data.py
streamlit run app.py
```

## Dataset and limitations
The included sample data is generated from simple message templates and is intended for learning the end-to-end workflow. Similar wording may appear in both training and test splits, so evaluation scores can be optimistic and are **not** evidence of real-world spam detection performance. For a stronger portfolio version, repeat the experiment with a well-documented, properly licensed public dataset and report those results separately.

## Tools
Python, pandas, scikit-learn, TF-IDF, Logistic Regression, Streamlit, Matplotlib.
