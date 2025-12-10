# backend/app.py
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from crypto import derive_aes_key_from_password, encrypt_text, decrypt_text, protect_key, unprotect_key
from stegano import encode, decode
from werkzeug.utils import secure_filename
from PIL import Image
import os

# Import Mongo + bcrypt
from models import create_user, find_user_by_email, check_password, bcrypt

app = Flask(__name__)

# Enable CORS
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)
bcrypt.init_app(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# ----------------------------------------------------
# REGISTER
# ----------------------------------------------------
@app.route("/register", methods=["POST", "OPTIONS"])
def register():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    try:
        data = request.json
        username = data.get("username")
        email = data.get("email")
        password = data.get("password")
        confirm = data.get("confirm")

        if not username or not email or not password or not confirm:
            return jsonify({"error": "All fields required"}), 400

        if password != confirm:
            return jsonify({"error": "Passwords do not match"}), 400

        existing = find_user_by_email(email)
        if existing:
            return jsonify({"error": "Email already registered"}), 400

        create_user(username, email, password)
        return jsonify({"message": "User registered successfully"})

    except Exception as e:
        print("[REGISTER ERROR]", e)
        return jsonify({"error": str(e)}), 500


# ----------------------------------------------------
# LOGIN
# ----------------------------------------------------
@app.route("/login", methods=["POST", "OPTIONS"])
def login():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    try:
        data = request.json
        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return jsonify({"error": "Email and password required"}), 400

        user = find_user_by_email(email)
        if not user:
            return jsonify({"error": "User not found"}), 400

        if not check_password(user, password):
            return jsonify({"error": "Invalid credentials"}), 400

        return jsonify({"message": "Login successful", "username": user["username"]})

    except Exception as e:
        print("[LOGIN ERROR]", e)
        return jsonify({"error": str(e)}), 500


# ----------------------------------------------------
# ENCRYPT
# ----------------------------------------------------
@app.route("/encrypt", methods=["POST"])
def encrypt_route():
    try:
        text = request.form.get("text", "")
        aes_password = request.form.get("aes_key", "")
        passphrase = request.form.get("passphrase", "")
        image = request.files.get("image")

        if not text or not aes_password or not passphrase or not image:
            return jsonify({"error": "Missing required fields"}), 400

        # AES key
        aes_key = derive_aes_key_from_password(aes_password)

        # Encrypt text
        ciphertext = encrypt_text(text, aes_key)

        # Convert uploaded image to PNG
        input_name = secure_filename(image.filename)
        base = os.path.splitext(input_name)[0]
        png_name = base + ".png"
        input_path = os.path.join(UPLOAD_FOLDER, png_name)

        img = Image.open(image).convert("RGB")
        img.save(input_path, "PNG")

        # Save encoded image
        output_name = "encoded_" + png_name
        output_path = os.path.join(UPLOAD_FOLDER, output_name)
        encode(input_path, ciphertext, output_path)

        # Protect AES key
        obfuscated_key = protect_key(aes_key, passphrase)

        return jsonify({
            "ciphertext": ciphertext,
            "obfuscated_key": obfuscated_key,
            "download_url": f"/download/{output_name}",
        })

    except Exception as e:
        print("[ENCRYPT ERROR]:", e)
        return jsonify({"error": str(e)}), 500


# ----------------------------------------------------
# DECRYPT
# ----------------------------------------------------
@app.route("/decrypt", methods=["POST"])
def decrypt_route():
    try:
        obf_key = request.form.get("obfuscated_key", "")
        passphrase = request.form.get("passphrase", "")
        image = request.files.get("image")

        if not obf_key or not passphrase or not image:
            return jsonify({"error": "Missing required fields"}), 400

        # reconstruct AES key
        aes_key = unprotect_key(obf_key, passphrase)

        # convert to PNG
        input_name = secure_filename(image.filename)
        base = os.path.splitext(input_name)[0]
        png_name = "decode_" + base + ".png"
        input_path = os.path.join(UPLOAD_FOLDER, png_name)

        img = Image.open(image).convert("RGB")
        img.save(input_path, "PNG")

        # extract ciphertext
        hidden = decode(input_path)
        if not hidden:
            return jsonify({"error": "No hidden data found. Wrong image."}), 400

        plaintext = decrypt_text(hidden, aes_key)
        return jsonify({"message": plaintext})

    except Exception as e:
        print("[DECRYPT ERROR]:", e)
        return jsonify({"error": f"Decryption failed: {str(e)}"}), 500


# ----------------------------------------------------
# DOWNLOAD
# ----------------------------------------------------
@app.route("/download/<filename>")
def download(filename):
    return send_from_directory(UPLOAD_FOLDER, filename, as_attachment=True)


# ----------------------------------------------------
# RUN
# ----------------------------------------------------
if __name__ == "__main__":
    print("🚀 Backend running: AES-256 + Bi-LSB + MongoDB Auth")
    app.run(host="0.0.0.0", port=5000, debug=True)
