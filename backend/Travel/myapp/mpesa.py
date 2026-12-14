

import base64
from datetime import datetime

import requests
from django.conf import settings


def generate_access_token():
    """
    Generate an OAuth access token from Safaricom Daraja.
    """

    consumer_key = settings.MPESA_CONSUMER_KEY
    consumer_secret = settings.MPESA_CONSUMER_SECRET

    if not consumer_key or not consumer_secret:
        raise ValueError("M-Pesa consumer credentials are missing.")

    credentials = f"{consumer_key}:{consumer_secret}"

    encoded_credentials = base64.b64encode(
        credentials.encode("utf-8")
    ).decode("utf-8")

    url = (
        f"{settings.MPESA_BASE_URL.rstrip('/')}"
        "/oauth/v1/generate?grant_type=client_credentials"
    )

    headers = {
        "Authorization": f"Basic {encoded_credentials}"
    }

    response = requests.get(
        url,
        headers=headers,
        timeout=30
    )

    response.raise_for_status()

    data = response.json()

    access_token = data.get("access_token")

    if not access_token:
        raise ValueError("Safaricom did not return an access token.")

    return access_token


def initiate_stk_push(phone_number, amount, account_reference):
    """
    Initiate an M-Pesa STK Push payment request.
    """

    access_token = generate_access_token()

    shortcode = settings.MPESA_SHORTCODE
    passkey = settings.MPESA_PASSKEY
    callback_url = settings.MPESA_CALLBACK_URL

    if not all([shortcode, passkey, callback_url]):
        raise ValueError("M-Pesa payment settings are incomplete.")

    if not callback_url.startswith("https://"):
        raise ValueError("M-Pesa callback URL must use HTTPS.")

    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")

    password_string = f"{shortcode}{passkey}{timestamp}"

    password = base64.b64encode(
        password_string.encode("utf-8")
    ).decode("utf-8")

    url = (
        f"{settings.MPESA_BASE_URL.rstrip('/')}"
        "/mpesa/stkpush/v1/processrequest"
    )

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json"
    }

    payload = {
        "BusinessShortCode": shortcode,
        "Password": password,
        "Timestamp": timestamp,
        "TransactionType": "CustomerPayBillOnline",
        "Amount": int(amount),
        "PartyA": phone_number,
        "PartyB": shortcode,
        "PhoneNumber": phone_number,
        "CallBackURL": callback_url,
        "AccountReference": str(account_reference),
        "TransactionDesc": "Tour Booking Payment"
    }

    response = requests.post(
        url,
        json=payload,
        headers=headers,
        timeout=30
    )

    response.raise_for_status()

    return response.json()
