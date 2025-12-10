# backend/models.py
from pymongo import MongoClient
from flask_bcrypt import Bcrypt

# initialize bcrypt (we’ll pass Flask app later in app.py)
bcrypt = Bcrypt()

# connect to MongoDB
client = MongoClient("mongodb://localhost:27017/")
db = client["stegano_app"]
users = db["users"]

# create user
def create_user(username, email, password):
    hashed_pw = bcrypt.generate_password_hash(password).decode("utf-8")
    users.insert_one({"username": username, "email": email, "password": hashed_pw})

# find user by email
def find_user_by_email(email):
    return users.find_one({"email": email})

# check password
def check_password(user, password):
    return bcrypt.check_password_hash(user["password"], password)
