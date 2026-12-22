from pathlib import Path
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
DATA.mkdir(exist_ok=True)
rng = np.random.default_rng(19)

spam_templates = [
    "Congratulations you have won a free prize claim your reward now",
    "Urgent offer limited time click here to receive cash bonus",
    "You are selected for a special lottery winner payment",
    "Earn money fast work from home no experience required",
    "Free entry in our exclusive contest reply now",
    "Your account has a security alert verify details immediately",
    "Lowest price medicines available order today",
    "Act now and get a guaranteed bonus gift",
    "Claim your free vacation ticket before offer expires",
    "Winner notification send bank details to receive funds",
]
ham_templates = [
    "Hi team please find the meeting notes attached for review",
    "Can we move our project discussion to tomorrow afternoon",
    "Please review the updated report before the client call",
    "Your appointment is confirmed for the scheduled date",
    "I have shared the monthly sales analysis in the folder",
    "Thanks for your feedback I will update the document",
    "The invoice for last month is attached for your records",
    "Let me know if you need any help with the presentation",
    "Reminder our weekly team meeting starts at ten",
    "Please find the requested information below",
]
spam_extras = [" free", "!!!", " click", " cash", " now", " offer", " winner"]
ham_extras = [" please", " regards", " tomorrow", " project", " thanks", " attached"]

rows = []
for i in range(3_000):
    label = int(rng.random() < 0.42)
    text = str(rng.choice(spam_templates if label else ham_templates))
    extras = spam_extras if label else ham_extras
    for _ in range(int(rng.integers(0, 4))):
        text += str(rng.choice(extras))
    rows.append((f"EMAIL-{i+1:05d}", text, label, "spam" if label else "ham"))

df = pd.DataFrame(rows, columns=["email_id", "text", "label", "label_name"])
df.to_csv(DATA / "synthetic_emails.csv", index=False)
print(f"Created {len(df):,} synthetic email records in {DATA}")
