import os
import smtplib
from email.message import EmailMessage

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr


class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    subject: str = ""
    message: str


app = FastAPI(title="SC.dev Portfolio API", version="1.0.0")

allowed_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/contact")
def contact(payload: ContactMessage):
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    contact_to = os.getenv("CONTACT_TO_EMAIL", "sriramchinmay@gmail.com")

    # The backend can be deployed before SMTP is configured.
    # In that case, return a useful error instead of silently losing messages.
    if not smtp_host or not smtp_user or not smtp_password:
        raise HTTPException(
            status_code=503,
            detail="Contact delivery is not configured yet.",
        )

    msg = EmailMessage()
    msg["Subject"] = payload.subject or "New portfolio contact"
    msg["From"] = smtp_user
    msg["To"] = contact_to
    msg["Reply-To"] = payload.email
    msg.set_content(
        f"Name: {payload.name}\n"
        f"Email: {payload.email}\n"
        f"Subject: {payload.subject}\n\n"
        f"{payload.message}"
    )

    try:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail="Email delivery failed.",
        ) from exc

    return {"ok": True}
