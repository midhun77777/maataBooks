from __future__ import annotations

import csv
import functools
import io
import os
import sqlite3
from datetime import datetime, timedelta
from typing import Any, Callable

from flask import (
    Flask,
    Response,
    jsonify,
    redirect,
    render_template,
    request,
    session,
    url_for,
)
from werkzeug.security import check_password_hash, generate_password_hash

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "maatabooks.db")

app = Flask(__name__, template_folder="templates", static_folder="static")
app.secret_key = os.environ.get("MAATABOOKS_SECRET_KEY", "maatabooks-local-secret-2026")


def login_required(fn: Callable[..., Any]) -> Callable[..., Any]:
    @functools.wraps(fn)
    def wrapper(*args: Any, **kwargs: Any) -> Any:
        if not session.get("user_id"):
            if request.path.startswith("/api/"):
                return jsonify({"error": "Authentication required"}), 401
            return redirect(url_for("login"))
        return fn(*args, **kwargs)

    return wrapper


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE COLLATE NOCASE,
                shop_name TEXT NOT NULL DEFAULT 'MaataBooks Book Store',
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS customers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE COLLATE NOCASE,
                phone TEXT DEFAULT ''
            );

            CREATE TABLE IF NOT EXISTS transactions (
                id TEXT PRIMARY KEY,
                type TEXT NOT NULL CHECK (type IN ('sale', 'expense', 'credit', 'payment')),
                amount INTEGER NOT NULL CHECK (amount > 0),
                customer_name TEXT DEFAULT '',
                note TEXT NOT NULL DEFAULT '',
                raw_transcript TEXT DEFAULT '',
                language TEXT NOT NULL DEFAULT 'en',
                date TEXT NOT NULL,
                created_at TEXT NOT NULL,
                input_method TEXT NOT NULL DEFAULT 'voice',
                confidence REAL DEFAULT 0.9
            );

            CREATE TABLE IF NOT EXISTS pilot_metrics (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                voice_attempted INTEGER NOT NULL DEFAULT 0,
                voice_saved INTEGER NOT NULL DEFAULT 0,
                manual_saved INTEGER NOT NULL DEFAULT 0,
                duplicates_blocked INTEGER NOT NULL DEFAULT 0,
                edits_count INTEGER NOT NULL DEFAULT 0
            );
            """
        )

        metric_row = conn.execute("SELECT COUNT(*) AS cnt FROM pilot_metrics").fetchone()
        if metric_row["cnt"] == 0:
            conn.execute(
                """
                INSERT INTO pilot_metrics (id, voice_attempted, voice_saved, manual_saved, duplicates_blocked, edits_count)
                VALUES (1, 0, 0, 0, 0, 0)
                """
            )
            conn.commit()

        user_row = conn.execute("SELECT COUNT(*) AS cnt FROM users").fetchone()
        if user_row["cnt"] == 0:
            conn.execute(
                """
                INSERT INTO users (username, shop_name, password_hash, created_at)
                VALUES (?, ?, ?, ?)
                """,
                (
                    "owner",
                    "MaataBooks Book Store",
                    generate_password_hash("1234"),
                    datetime.now().isoformat(),
                ),
            )
            conn.commit()


def clear_all_data(conn: sqlite3.Connection) -> None:
    conn.execute("DELETE FROM transactions")
    conn.execute("DELETE FROM customers")
    conn.execute("DELETE FROM pilot_metrics")
    conn.execute(
        """
        INSERT INTO pilot_metrics (id, voice_attempted, voice_saved, manual_saved, duplicates_blocked, edits_count)
        VALUES (1, 0, 0, 0, 0, 0)
        """
    )
    conn.commit()


def seed_sample_data(conn: sqlite3.Connection) -> None:
    conn.execute("DELETE FROM transactions")
    conn.execute("DELETE FROM customers")
    conn.execute("DELETE FROM pilot_metrics")

    customers = [
        ("Ravi", "98480 12345"),
        ("Lakshmi", "98490 54321"),
        ("Suresh", "97012 33445"),
        ("Anitha", "99891 77889"),
    ]
    conn.executemany(
        "INSERT OR IGNORE INTO customers (name, phone) VALUES (?, ?)", customers
    )

    today = datetime.now().date()
    d = lambda offset: (today + timedelta(days=offset)).isoformat()
    now_iso = datetime.now().isoformat()

    samples = [
        ("seed-1", "sale", 1450, "", "Morning textbook & notebook sales", "", "en", d(0), now_iso, "voice", 0.94),
        ("seed-2", "expense", 420, "", "Wholesale pens & registers stock", "", "te", d(0), now_iso, "voice", 0.91),
        ("seed-3", "credit", 350, "Ravi", "Class 10 exam guides on credit", "", "te", d(0), now_iso, "voice", 0.92),
        ("seed-4", "sale", 2800, "", "Novels & school books sales", "", "hi", d(-1), now_iso, "voice", 0.95),
        ("seed-5", "credit", 600, "Lakshmi", "College textbooks & geometry box on credit", "", "te", d(-1), now_iso, "voice", 0.90),
        ("seed-6", "expense", 950, "", "Photocopy paper & printer ink", "", "en", d(-1), now_iso, "manual", 1.0),
        ("seed-7", "sale", 3150, "", "Counter & UPI book sales", "", "en", d(-2), now_iso, "voice", 0.93),
        ("seed-8", "credit", 850, "Suresh", "Competitive exam books on credit", "", "hi", d(-2), now_iso, "voice", 0.89),
        ("seed-9", "payment", 300, "Suresh", "Partial credit repayment", "", "hi", d(-2), now_iso, "voice", 0.91),
        ("seed-10", "sale", 2400, "", "Notebooks & chart paper sales", "", "te", d(-3), now_iso, "voice", 0.92),
        ("seed-11", "expense", 600, "", "Bookstore electricity bill", "", "en", d(-3), now_iso, "manual", 1.0),
        ("seed-12", "credit", 450, "Anitha", "Drawing books & color pens on credit", "", "en", d(-4), now_iso, "voice", 0.90),
        ("seed-13", "payment", 450, "Anitha", "Settled balance via UPI", "", "en", d(-3), now_iso, "voice", 0.94),
        ("seed-14", "sale", 2900, "", "Weekend bookstore & stationery sales", "", "te", d(-4), now_iso, "voice", 0.93),
        ("seed-15", "sale", 2200, "", "Daily book counter sales", "", "hi", d(-5), now_iso, "voice", 0.90),
        ("seed-16", "expense", 1100, "", "Wholesale book distributor stock", "", "hi", d(-5), now_iso, "voice", 0.88),
        ("seed-17", "sale", 2650, "", "Cash & UPI textbook sales", "", "en", d(-6), now_iso, "voice", 0.92),
    ]
    conn.executemany(
        """
        INSERT INTO transactions
        (id, type, amount, customer_name, note, raw_transcript, language, date, created_at, input_method, confidence)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        samples,
    )
    conn.execute(
        """
        INSERT INTO pilot_metrics (id, voice_attempted, voice_saved, manual_saved, duplicates_blocked, edits_count)
        VALUES (1, 12, 11, 3, 1, 1)
        """
    )
    conn.commit()


def build_state_payload(conn: sqlite3.Connection) -> dict[str, Any]:
    tx_rows = conn.execute(
        "SELECT * FROM transactions ORDER BY date DESC, created_at DESC"
    ).fetchall()
    cust_rows = conn.execute("SELECT name, phone FROM customers ORDER BY name ASC").fetchall()
    metric_row = conn.execute("SELECT * FROM pilot_metrics WHERE id = 1").fetchone()

    transactions = [
        {
            "id": r["id"],
            "type": r["type"],
            "amount": r["amount"],
            "customerName": r["customer_name"] or "",
            "note": r["note"],
            "rawTranscript": r["raw_transcript"] or "",
            "language": r["language"],
            "date": r["date"],
            "createdAt": r["created_at"],
            "inputMethod": r["input_method"],
            "confidence": r["confidence"],
        }
        for r in tx_rows
    ]

    cust_map: dict[str, dict[str, Any]] = {}
    for c in cust_rows:
        key = c["name"].strip().lower()
        cust_map[key] = {
            "name": c["name"].strip(),
            "phone": c["phone"] or "",
            "totalCredit": 0,
            "totalPayments": 0,
            "pendingBalance": 0,
            "lastActivityDate": "",
            "transactionCount": 0,
        }

    for tx in transactions:
        if tx["type"] in ("credit", "payment") and tx["customerName"].strip():
            clean = tx["customerName"].strip()
            key = clean.lower()
            entry = cust_map.setdefault(
                key,
                {
                    "name": clean,
                    "phone": "",
                    "totalCredit": 0,
                    "totalPayments": 0,
                    "pendingBalance": 0,
                    "lastActivityDate": tx["date"],
                    "transactionCount": 0,
                },
            )
            if tx["type"] == "credit":
                entry["totalCredit"] += tx["amount"]
            else:
                entry["totalPayments"] += tx["amount"]
            entry["pendingBalance"] = entry["totalCredit"] - entry["totalPayments"]
            entry["transactionCount"] += 1
            if not entry["lastActivityDate"] or tx["date"] > entry["lastActivityDate"]:
                entry["lastActivityDate"] = tx["date"]

    customers = sorted(
        cust_map.values(),
        key=lambda c: (-c["pendingBalance"], c["name"].lower()),
    )

    metrics = (
        {
            "voiceAttempted": metric_row["voice_attempted"],
            "voiceSaved": metric_row["voice_saved"],
            "manualSaved": metric_row["manual_saved"],
            "duplicatesBlocked": metric_row["duplicates_blocked"],
            "editsCount": metric_row["edits_count"],
        }
        if metric_row
        else {
            "voiceAttempted": 0,
            "voiceSaved": 0,
            "manualSaved": 0,
            "duplicatesBlocked": 0,
            "editsCount": 0,
        }
    )

    return {
        "transactions": transactions,
        "customers": customers,
        "pilotMetrics": metrics,
        "user": {
            "username": session.get("username", ""),
            "shopName": session.get("shop_name", "MaataBooks Book Store"),
        },
    }


@app.route("/login", methods=["GET", "POST"])
def login() -> Any:
    if session.get("user_id"):
        return redirect(url_for("index"))

    error = None
    mode = request.args.get("mode", "login")
    if request.method == "POST":
        username = (request.form.get("username") or "").strip()
        password = (request.form.get("password") or "").strip()

        with get_db() as conn:
            user = conn.execute(
                "SELECT id, username, shop_name, password_hash FROM users WHERE username = ?",
                (username,),
            ).fetchone()

        if user and check_password_hash(user["password_hash"], password):
            session["user_id"] = user["id"]
            session["username"] = user["username"]
            session["shop_name"] = user["shop_name"]
            return redirect(url_for("index"))
        error = "Invalid username or PIN/password. Try owner / 1234 or create an account."

    return render_template("login.html", error=error, mode=mode)


@app.route("/register", methods=["POST"])
def register() -> Any:
    username = (request.form.get("username") or "").strip()
    shop_name = (request.form.get("shop_name") or "").strip() or "MaataBooks Book Store"
    password = (request.form.get("password") or "").strip()

    if len(username) < 2 or len(password) < 4:
        return render_template(
            "login.html",
            error="Username must be at least 2 characters and PIN/password at least 4 characters.",
            mode="register",
        )

    with get_db() as conn:
        existing = conn.execute(
            "SELECT id FROM users WHERE username = ?", (username,)
        ).fetchone()
        if existing:
            return render_template(
                "login.html",
                error="That username or phone is already registered. Please sign in.",
                mode="register",
            )
        cur = conn.execute(
            """
            INSERT INTO users (username, shop_name, password_hash, created_at)
            VALUES (?, ?, ?, ?)
            """,
            (username, shop_name, generate_password_hash(password), datetime.now().isoformat()),
        )
        conn.commit()
        session["user_id"] = cur.lastrowid
        session["username"] = username
        session["shop_name"] = shop_name

    return redirect(url_for("index"))


@app.route("/logout", methods=["GET", "POST"])
def logout() -> Any:
    session.clear()
    return redirect(url_for("login"))


@app.route("/")
@login_required
def index() -> str:
    return render_template(
        "index.html",
        current_user=session.get("username", "owner"),
        shop_name=session.get("shop_name", "MaataBooks Book Store"),
    )


@app.route("/api/state", methods=["GET"])
@login_required
def api_state() -> Response:
    with get_db() as conn:
        return jsonify(build_state_payload(conn))


@app.route("/api/transactions", methods=["POST"])
@login_required
def api_add_transactions() -> tuple[Response, int]:
    payload = request.get_json(silent=True) or {}
    items = payload.get("items") or []
    force = bool(payload.get("force", False))

    if not isinstance(items, list) or not items:
        return jsonify({"error": "No transactions provided"}), 400

    with get_db() as conn:
        if not force:
            for item in items:
                dup = conn.execute(
                    """
                    SELECT id FROM transactions
                    WHERE type = ? AND amount = ? AND date = ? AND LOWER(TRIM(customer_name)) = LOWER(TRIM(?))
                    LIMIT 1
                    """,
                    (
                        item.get("type", "sale"),
                        int(round(float(item.get("amount", 0)))),
                        item.get("date", datetime.now().date().isoformat()),
                        item.get("customerName") or "",
                    ),
                ).fetchone()
                if dup:
                    conn.execute(
                        "UPDATE pilot_metrics SET duplicates_blocked = duplicates_blocked + 1 WHERE id = 1"
                    )
                    conn.commit()
                    return jsonify({"error": "duplicate_detected", "duplicateId": dup["id"]}), 409

        now_iso = datetime.now().isoformat()
        voice_added = 0
        manual_added = 0

        for idx, item in enumerate(items):
            tx_type = item.get("type")
            amount = int(round(float(item.get("amount", 0))))
            customer_name = (item.get("customerName") or "").strip()
            if tx_type not in ("sale", "expense", "credit", "payment") or amount <= 0:
                return jsonify({"error": "Invalid transaction type or amount"}), 400
            if tx_type in ("credit", "payment") and not customer_name:
                return jsonify({"error": "Customer name is required for credit or payment"}), 400

            tx_id = f"tx-{int(datetime.now().timestamp() * 1000)}-{idx}"
            input_method = item.get("inputMethod", "voice")
            if input_method == "voice":
                voice_added += 1
            else:
                manual_added += 1

            conn.execute(
                """
                INSERT INTO transactions
                (id, type, amount, customer_name, note, raw_transcript, language, date, created_at, input_method, confidence)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    tx_id,
                    tx_type,
                    amount,
                    customer_name,
                    (item.get("note") or tx_type.title()).strip(),
                    (item.get("rawTranscript") or "").strip(),
                    item.get("language", "en"),
                    item.get("date") or datetime.now().date().isoformat(),
                    now_iso,
                    input_method,
                    float(item.get("confidence") or 0.9),
                ),
            )
            if customer_name:
                conn.execute(
                    "INSERT OR IGNORE INTO customers (name, phone) VALUES (?, '')",
                    (customer_name,),
                )

        conn.execute(
            """
            UPDATE pilot_metrics
            SET voice_saved = voice_saved + ?, manual_saved = manual_saved + ?
            WHERE id = 1
            """,
            (voice_added, manual_added),
        )
        conn.commit()
        return jsonify(build_state_payload(conn)), 201


@app.route("/api/transactions/<tx_id>", methods=["PUT"])
@login_required
def api_update_transaction(tx_id: str) -> tuple[Response, int]:
    patch = request.get_json(silent=True) or {}
    tx_type = patch.get("type")
    amount = int(round(float(patch.get("amount", 0))))
    customer_name = (patch.get("customerName") or "").strip()
    date_str = patch.get("date") or datetime.now().date().isoformat()
    note = (patch.get("note") or "").strip()

    if tx_type not in ("sale", "expense", "credit", "payment") or amount <= 0:
        return jsonify({"error": "Invalid type or amount"}), 400
    if tx_type in ("credit", "payment") and not customer_name:
        return jsonify({"error": "Customer name required"}), 400

    with get_db() as conn:
        cur = conn.execute(
            """
            UPDATE transactions
            SET type = ?, amount = ?, customer_name = ?, date = ?, note = ?
            WHERE id = ?
            """,
            (tx_type, amount, customer_name, date_str, note or tx_type.title(), tx_id),
        )
        if cur.rowcount == 0:
            return jsonify({"error": "Transaction not found"}), 404
        if customer_name:
            conn.execute(
                "INSERT OR IGNORE INTO customers (name, phone) VALUES (?, '')",
                (customer_name,),
            )
        conn.execute("UPDATE pilot_metrics SET edits_count = edits_count + 1 WHERE id = 1")
        conn.commit()
        return jsonify(build_state_payload(conn)), 200


@app.route("/api/transactions/<tx_id>", methods=["DELETE"])
@login_required
def api_delete_transaction(tx_id: str) -> tuple[Response, int]:
    with get_db() as conn:
        cur = conn.execute("DELETE FROM transactions WHERE id = ?", (tx_id,))
        if cur.rowcount == 0:
            return jsonify({"error": "Transaction not found"}), 404
        conn.commit()
        return jsonify(build_state_payload(conn)), 200


@app.route("/api/customers", methods=["POST"])
@login_required
def api_add_customer() -> tuple[Response, int]:
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    phone = (data.get("phone") or "").strip()
    if not name:
        return jsonify({"error": "Customer name is required"}), 400

    with get_db() as conn:
        conn.execute(
            "INSERT OR IGNORE INTO customers (name, phone) VALUES (?, ?)",
            (name, phone),
        )
        conn.commit()
        return jsonify(build_state_payload(conn)), 201


@app.route("/api/metrics/voice-attempt", methods=["POST"])
@login_required
def api_voice_attempt() -> Response:
    with get_db() as conn:
        conn.execute(
            "UPDATE pilot_metrics SET voice_attempted = voice_attempted + 1 WHERE id = 1"
        )
        conn.commit()
        return jsonify(build_state_payload(conn))


@app.route("/api/reset", methods=["POST"])
@login_required
def api_reset() -> Response:
    with get_db() as conn:
        seed_sample_data(conn)
        return jsonify(build_state_payload(conn))


@app.route("/api/clear", methods=["POST"])
@login_required
def api_clear() -> Response:
    with get_db() as conn:
        clear_all_data(conn)
        return jsonify(build_state_payload(conn))


@app.route("/api/export.csv", methods=["GET"])
@login_required
def api_export_csv() -> Response:
    with get_db() as conn:
        rows = conn.execute(
            "SELECT date, type, amount, customer_name, note, input_method, language FROM transactions ORDER BY date DESC"
        ).fetchall()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Date", "Type", "Amount (INR)", "Customer", "Note", "Input Method", "Language"])
    for r in rows:
        writer.writerow(
            [
                r["date"],
                r["type"],
                r["amount"],
                r["customer_name"] or "",
                r["note"],
                r["input_method"],
                r["language"],
            ]
        )

    return Response(
        output.getvalue(),
        mimetype="text/csv",
        headers={"Content-Disposition": "attachment; filename=maatabooks-backup.csv"},
    )


init_db()

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
