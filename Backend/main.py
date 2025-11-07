import bcrypt
from database import db
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import text
import os
from dotenv import load_dotenv
import uvicorn
from middleware import create_token, verify_token
from populate_data import populate_data

load_dotenv()

app = FastAPI(title="Nigerian State API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ========= Populate Data ========
# check if data is already populted
checkQuery = text("""
        SELECT * FROM states
        WHERE capital IS NOT NULL
        """)
result = db.execute(checkQuery).fetchall()

# if there is no data, populate data
if not result:
    populate_data()


class User(BaseModel):
    name: str = Field(..., example = "John Doe")
    email: str = Field(..., example = "john@example.com")
    password: str = Field(..., example = "1234")
    
@app.post("/signup")
def signup(input: User):
    try:
        checkQuery = text("""
        SELECT * FROM users
        WHERE email = :email
        """)
        result = db.execute(checkQuery, {"email": input.email}).fetchone()
        
        if result:
            raise HTTPException(status_code=403, detail=f"User with email {result.email} already exist")
        
        query = text("""
        INSERT INTO users (name, email, password)
        VALUES (:name, :email, :password)
        """)
        
        salt = bcrypt.gensalt()
        hashedpassword = bcrypt.hashpw(input.password.encode('utf-8'), salt)
        db.execute(query, {"name": input.name, "email": input.email, "password": hashedpassword})
        db.commit()
        
        return {
            "message": "User signed up successfully!",
            "data": {
                "name": input.name,
                "email": input.email
            }
        }
    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail="Server Error: " + str(e))


class Login(BaseModel):
    email: str = Field(..., example='john@example.com')
    password: str = Field(..., example='1234')
    
@app.post('/login')
def login(input: Login):
    try:
        query = text("""
        SELECT * FROM users
        WHERE email = :email
        """)
        user = db.execute(query, {"email": input.email}).fetchone()
        if not user:
            raise HTTPException(status_code=403, detail="Invalid email or password")
        
        checkpassword = bcrypt.checkpw(input.password.encode("utf-8"), user.password.encode('utf-8'))
        
        if not checkpassword:
            raise HTTPException(status_code=403, detail="Invalid email or password")
        
        token = create_token({"email": user.email, "name": user.name, "id": user.id}, int(os.getenv("token_time")))

        return {
            "message": "User logged in successfullly",
            "token": token,
            "userData": {"email": user.email, "name": user.name, "id": user.id}
        }
        
    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail="Server Error: " + str(e))
    

@app.get('/states')
def get_states():
    query = text("""
    SELECT * FROM states
""")
    result = db.execute(query).fetchall()
    
    data = []
    for state in result:
        data.append({
            "name": state.name,
            "capital": state.capital,
            "region": state.region,
            "slogan": state.slogan,
            "population": state.population,
            "landmarks": state.landmarks
        })

    return {
        "message": "Request successful",
        "data": data
    }
    
    
@app.get("/getuser")
def get_user(user_data=Depends(verify_token)):
    query = text("""
    SELECT * FROM users
    WHERE id = :id
""")
    user = db.execute(query, {"id": user_data["id"]}).fetchone()
    print(user)
    return {
        "user_data": {"id": user.id, "name": user.name, "email": user.email}
    }



  
if __name__ == "__main__":
    uvicorn.run(app, host=os.getenv("host"), port=int(os.getenv("port")))