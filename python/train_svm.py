"""
Pipeline klasifikasi kategori pengaduan dengan Linear SVM.

Penggunaan:
    1. Ekspor CSV dari halaman Dataset SIPADU (kolom complaint_text dan label).
    2. Letakkan file CSV di folder ini.
    3. Jalankan:  python train_svm.py --csv dataset.csv

Alur evaluasi (sesuai Bab III proposal):
    - Dataset dibagi 80% data latih dan 20% data uji secara stratified.
    - Data uji 20% adalah hold-out test set: hanya dipakai di evaluasi akhir.
    - Pada data latih 80% dijalankan stratified 5-fold cross-validation.
      TF-IDF di-fit ulang pada lipatan pelatihan setiap iterasi.
    - Nilai C diuji pada kandidat 0,1; 1,0; dan 10,0. Nilai C terbaik dipilih
      berdasarkan rata-rata macro F1-score tertinggi.
    - Model dilatih ulang pada seluruh data latih 80% dengan C terbaik, lalu
      dievaluasi pada data uji 20%.

Output:
    - metrics.json          : metrik hold-out, hasil validasi silang, dan C terbaik
    - model.joblib          : pipeline TF-IDF + LinearSVC siap pakai
    - classification_report.txt

Catatan: kelas target berasal dari kolom label, yaitu kategori final yang
dipilih/dikonfirmasi responden di form. Rekomendasi Rule-Based tidak dipakai
sebagai label. Kolom service_type masih diterima agar CSV lama tetap bisa
dipakai, dan kolom label lama dibaca lebih dulu bila sudah terisi.

Catatan: folder ini adalah pelengkap opsional. Frontend SIPADU sudah punya
implementasi Linear SVM ringkas di JavaScript untuk keperluan demo.
"""

import argparse
import json

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import StratifiedKFold, cross_validate, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.svm import LinearSVC

CANDIDATES = [0.1, 1.0, 10.0]
LEGACY_LABELS = {
    "Pelayanan Kecamatan": "Pelayanan",
    "Surat/Keterangan": "Pelayanan",
    "Informasi Pelayanan": "Informasi",
}
SCORING = {
    "accuracy": "accuracy",
    "precision_macro": "precision_macro",
    "recall_macro": "recall_macro",
    "f1_macro": "f1_macro",
}


def load_dataset(path: str) -> pd.DataFrame:
    df = pd.read_csv(path)

    has_label = "label" in df.columns and df["label"].notna().any()
    if has_label:
        # Ekspor Dataset terbaru: label = kategori final responden.
        target_column = "label"
    elif "service_type" in df.columns:
        # Kompatibilitas CSV lama yang belum punya kolom label.
        df["label"] = df["service_type"]
        target_column = "label"
    else:
        raise SystemExit(
            "Kolom wajib belum ada di CSV: ['complaint_text', 'label']"
        )

    missing = {"complaint_text", target_column} - set(df.columns)
    if missing:
        raise SystemExit(f"Kolom wajib belum ada di CSV: {sorted(missing)}")

    df = df.dropna(subset=["complaint_text", target_column])
    df["label"] = df["label"].replace(LEGACY_LABELS)
    df["complaint_text"] = df["complaint_text"].astype(str).str.strip()
    df = df[df["complaint_text"].str.len() > 0]

    counts = df["label"].value_counts()
    rare = counts[counts < 2].index.tolist()
    if rare:
        print(f"Peringatan: kelas dengan <2 data dilewati untuk train-test split: {rare}")
        df = df[~df["label"].isin(rare)]

    if df["label"].nunique() < 2:
        raise SystemExit("Dataset harus punya minimal dua kelas (label).")

    return df


def build_pipeline(c_value: float) -> Pipeline:
    # Preprocessing teks Bahasa Indonesia untuk tahap awal.
    # Ganti ke Sastrawi bila sudah terpasang:
    #   pip install Sastrawi
    #  StemmerFactory; import StemmerFactory
    #   st = StemmerFactory().create_stemmer('indonesian')
    return Pipeline(
        [
            (
                "tfidf",
                TfidfVectorizer(
                    lowercase=True,
                    strip_accents="unicode",
                    ngram_range=(1, 2),
                    min_df=1,
                    sublinear_tf=True,
                ),
            ),
            ("svm", LinearSVC(kernel="linear", C=c_value, random_state=42)),
        ]
    )


def cross_validate_candidates(X_train, y_train, n_splits: int) -> dict:
    cv = StratifiedKFold(n_splits=n_splits, shuffle=True, random_state=42)
    results = {}
    for c_value in CANDIDATES:
        print(f"Validasi silang {n_splits} lipatan untuk C={c_value} ...")
        scores = cross_validate(
            build_pipeline(c_value),
            X_train,
            y_train,
            cv=cv,
            scoring=SCORING,
            error_score="raise",
        )
        results[c_value] = {
            metric: {
                "mean": float(scores[f"test_{metric}"].mean()),
                "std": float(scores[f"test_{metric}"].std()),
            }
            for metric in SCORING
        }
    return results


def main() -> None:
    parser = argparse.ArgumentParser(description="Training Linear SVM untuk SIPADU Panakkukang.")
    parser.add_argument("--csv", default="dataset.csv", help="Path file CSV dataset.")
    parser.add_argument("--test-size", type=float, default=0.2)
    args = parser.parse_args()

    df = load_dataset(args.csv)
    print(f"Total data: {len(df)}")
    print(df["label"].value_counts().to_string())

    X_train, X_test, y_train, y_test = train_test_split(
        df["complaint_text"],
        df["label"],
        test_size=args.test_size,
        random_state=42,
        stratify=df["label"],
    )

    min_class = int(y_train.value_counts().min())
    n_splits = min(5, min_class)
    if n_splits < 5:
        print(
            f"Peringatan: kelas terkecil pada data latih hanya {min_class} data, "
            f"validasi silang memakai {n_splits} lipatan (bukan 5)."
        )

    cv_results = {}
    if n_splits >= 2:
        cv_results = cross_validate_candidates(X_train, y_train, n_splits)
        print("\nRingkasan validasi silang (mean +/- std):")
        for c_value, metrics in cv_results.items():
            m = metrics["f1_macro"]
            print(f"  C={c_value:<5} macro F1 = {m['mean']:.4f} +/- {m['std']:.4f}")
        best_c = max(CANDIDATES, key=lambda c: cv_results[c]["f1_macro"]["mean"])
    else:
        print("Peringatan: validasi silang dilewati karena data terlalu sedikit.")
        best_c = 1.0

    print(f"\nC terbaik: {best_c}")
    pipeline = build_pipeline(best_c)
    pipeline.fit(X_train, y_train)
    predictions = pipeline.predict(X_test)

    report = classification_report(y_test, predictions, zero_division=0)
    matrix = confusion_matrix(y_test, predictions, labels=pipeline.classes_)
    metrics = {
        "accuracy": float(accuracy_score(y_test, predictions)),
        "best_c": float(best_c),
        "cv_folds": int(n_splits),
        "cv_results": {
            str(c_value): cv_results[c_value] for c_value in cv_results
        },
        "labels": [str(c) for c in pipeline.classes_],
        "confusion_matrix": matrix.tolist(),
        "classification_report": report,
        "n_train": int(len(X_train)),
        "n_test": int(len(X_test)),
    }

    print()
    print(report)
    print("Confusion matrix:")
    print(matrix)

    with open("metrics.json", "w", encoding="utf-8") as f:
        json.dump(metrics, f, indent=2, ensure_ascii=False)

    with open("classification_report.txt", "w", encoding="utf-8") as f:
        f.write(report)

    import joblib

    # Simpan pipeline utuh (TF-IDF + LinearSVC) sekaligus komponen terpisah
    # agar tetap kompatibel dengan pemakaian lama.
    joblib.dump(
        {
            "pipeline": pipeline,
            "vectorizer": pipeline.named_steps["tfidf"],
            "model": pipeline.named_steps["svm"],
            "best_c": best_c,
        },
        "model.joblib",
    )
    print("\nTersimpan: metrics.json, model.joblib, classification_report.txt")


if __name__ == "__main__":
    main()
