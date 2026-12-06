from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash
from config.settings import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRY_MINUTES



password_hash = PasswordHash.recommended()

def hash_password(password: str) -> str:
    return password_hash.hash(password)

def verify_password(plain: str, hashed: str) -> bool:
    return password_hash.verify(plain, hashed)

def create_access_token(subject: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRY_MINUTES)
    return jwt.encode({
        "sub" : subject,
        "exp" : expire
    }, SECRET_KEY, algorithm = ALGORITHM)

def decode_token(token: str) -> str | None:
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM]).get("sub")
    except:
        return None
