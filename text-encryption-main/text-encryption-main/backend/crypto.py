# backend/crypto.py
import os
import base64
import hashlib
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.backends import default_backend

def derive_aes_key_from_password(password: str) -> bytes:
    """Derive 32-byte AES key via SHA-256 (user asked for SHA-256 key derivation)."""
    return hashlib.sha256(password.encode('utf-8')).digest()

def encrypt_text(plain_text: str, aes_key: bytes) -> str:
    """Encrypt plaintext with AES-256-CBC and return base64(iv + ciphertext)."""
    iv = os.urandom(16)
    padder = padding.PKCS7(128).padder()
    padded = padder.update(plain_text.encode('utf-8')) + padder.finalize()

    cipher = Cipher(algorithms.AES(aes_key), modes.CBC(iv), backend=default_backend())
    encryptor = cipher.encryptor()
    ct = encryptor.update(padded) + encryptor.finalize()

    return base64.b64encode(iv + ct).decode('utf-8')

def decrypt_text(cipher_b64: str, aes_key: bytes) -> str:
    """Decrypt base64(iv + ciphertext) with AES-256-CBC and return plaintext."""
    try:
        # fix base64 padding if needed
        s = cipher_b64.strip()
        pad = (4 - (len(s) % 4)) % 4
        if pad:
            s += "=" * pad

        data = base64.b64decode(s)
        if len(data) < 16:
            raise ValueError("Ciphertext too short.")

        iv = data[:16]
        ct = data[16:]

        cipher = Cipher(algorithms.AES(aes_key), modes.CBC(iv), backend=default_backend())
        decryptor = cipher.decryptor()
        padded = decryptor.update(ct) + decryptor.finalize()

        unpadder = padding.PKCS7(128).unpadder()
        plain = unpadder.update(padded) + unpadder.finalize()
        return plain.decode('utf-8')

    except Exception as e:
        # raise so caller (app) can respond with clear error
        raise RuntimeError(f"Decryption failed: {str(e)}")

# Obfuscation functions (protect/unprotect AES key with passphrase)
def protect_key(aes_key: bytes, passphrase: str) -> str:
    """
    Obfuscate AES key by XORing with SHA256(passphrase). Returns base64 string.
    """
    mask = hashlib.sha256(passphrase.encode('utf-8')).digest()
    if len(mask) != len(aes_key):
        raise ValueError("Mask/key length mismatch")
    obf = bytes(a ^ b for a, b in zip(aes_key, mask))
    return base64.b64encode(obf).decode('utf-8')

def unprotect_key(obf_b64: str, passphrase: str) -> bytes:
    """
    Recover AES key from base64(obfuscated_key) and passphrase.
    """
    try:
        obf = base64.b64decode(obf_b64.strip())
    except Exception as e:
        raise ValueError(f"Invalid obfuscated key (not valid base64): {e}")
    mask = hashlib.sha256(passphrase.encode('utf-8')).digest()
    if len(obf) != len(mask):
        raise ValueError("Obfuscated key length mismatch.")
    aes_key = bytes(a ^ b for a, b in zip(obf, mask))
    return aes_key
