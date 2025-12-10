// frontend/src/api.js
import axios from "axios";

const API_URL = "http://localhost:5000";

// 🔹 Register User
export const registerUser = async (username, email, password, confirm) => {
  const res = await axios.post(`${API_URL}/register`, {
    username,
    email,
    password,
    confirm,
  });
  return res.data; // {message} or {error}
};

// 🔹 Login User
export const loginUser = async (email, password) => {
  const res = await axios.post(`${API_URL}/login`, { email, password });
  return res.data; // {message, username} or {error}
};

// 🔹 Encrypt (AES-256 + Bi-LSB)
export const encrypt = async (text, aesKey, passphrase, imageFile) => {
  const form = new FormData();
  form.append("text", text);
  form.append("aes_key", aesKey);
  form.append("passphrase", passphrase);
  form.append("image", imageFile);

  const res = await axios.post(`${API_URL}/encrypt`, form);
  return res.data; // {ciphertext, obfuscated_key, download_url}
};

// 🔹 Decrypt
export const decrypt = async (obfuscatedKey, passphrase, imageFile) => {
  const form = new FormData();
  form.append("obfuscated_key", obfuscatedKey);
  form.append("passphrase", passphrase);
  form.append("image", imageFile);

  const res = await axios.post(`${API_URL}/decrypt`, form);
  return res.data; // {message} or {error}
};
