import requests
from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/superset", tags=["Superset"])

# Superset Configuration
SUPERSET_URL = "http://127.0.0.1:8088"
USERNAME = "admin"
PASSWORD = "admin"

# Embedded Dashboard UUID
DASHBOARD_ID = "2cd0038d-126b-4684-b0cf-53f1a2e5bb86"


@router.get("/guest-token")
def get_guest_token():
    try:
        session = requests.Session()

        # -----------------------------
        # STEP 1: Login to Superset
        # -----------------------------
        login = session.post(
            f"{SUPERSET_URL}/api/v1/security/login",
            json={
                "username": USERNAME,
                "password": PASSWORD,
                "provider": "db",
                "refresh": True,
            },
        )

        print("\n========== LOGIN ==========")
        print("Status Code :", login.status_code)
        print("Response    :", login.text)

        if login.status_code != 200:
            raise HTTPException(
                status_code=500,
                detail=f"Login Failed : {login.text}"
            )

        access_token = login.json()["access_token"]

        # -----------------------------
        # STEP 2: Get CSRF Token
        # -----------------------------
        csrf = session.get(
            f"{SUPERSET_URL}/api/v1/security/csrf_token/",
            headers={
                "Authorization": f"Bearer {access_token}"
            },
        )

        print("\n========== CSRF ==========")
        print("Status Code :", csrf.status_code)
        print("Response    :", csrf.text)

        if csrf.status_code != 200:
            raise HTTPException(
                status_code=500,
                detail=f"CSRF Failed : {csrf.text}"
            )

        csrf_token = csrf.json()["result"]

        # -----------------------------
        # STEP 3: Get Guest Token
        # -----------------------------
        guest = session.post(
            f"{SUPERSET_URL}/api/v1/security/guest_token/",
            headers={
                "Authorization": f"Bearer {access_token}",
                "X-CSRFToken": csrf_token,
                "Content-Type": "application/json",
            },
            json={
                "resources": [
                    {
                        "type": "dashboard",
                        "id": DASHBOARD_ID,
                    }
                ],
                "rls": [],
                "user": {
                    "username": "guest"
                }
            },
        )

        print("\n========== GUEST TOKEN ==========")
        print("Status Code :", guest.status_code)
        print("Response    :", guest.text)

        if guest.status_code != 200:
            raise HTTPException(
                status_code=500,
                detail=f"Guest Token Failed : {guest.text}"
            )

        return guest.json()

    except requests.exceptions.ConnectionError:
        raise HTTPException(
            status_code=500,
            detail="Cannot connect to Superset. Make sure Superset is running on http://127.0.0.1:8088"
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )