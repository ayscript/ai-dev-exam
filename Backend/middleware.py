from datetime import datetime, timedelta
from fastapi import Security
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import jwt
from dotenv import load_dotenv
import os

load_dotenv()

bearer = HTTPBearer()

secret_key = os.getenv("token_time")


def create_token(details, expiry):
    expire = datetime.now() + timedelta(minutes=expiry)
    
    details.update({"exp": expire})

    encoded_jwt = jwt.encode(details, secret_key)

    return encoded_jwt

def verify_token(request: HTTPAuthorizationCredentials = Security(bearer)):
    
    token = request.credentials
    
    verified_token =jwt.decode(token, secret_key, algorithms=["HS256"])    
    
    return {
        "email": verified_token.get("email"),
        "name": verified_token.get("name"),
        "id" : verified_token.get("id")
    }