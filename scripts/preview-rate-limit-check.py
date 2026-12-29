#!/usr/bin/env python3
"""Single-session Preview rate-limit threshold check for QuickCV.

Runs all requests over ONE persistent HTTPS connection (stable source IP)
against a Vercel Preview deployment and verifies the exact threshold:
requests 1-12 -> 200, request 13 -> 429.

Usage (from a machine with a stable public IP):
  1. Vercel Dashboard -> project quickcv -> Settings -> Deployment Protection
     -> Protection Bypass -> create a secret (any value, e.g. a random string).
  2. PREVIEW_URL=https://<preview-url> BYPASS_SECRET=<secret> \
       python3 scripts/preview-rate-limit-check.py
  3. Delete the bypass secret in the dashboard when done.

The script never prints the secret. It waits for a fresh 60s window first
so earlier test traffic cannot pollute the count (the limiter keys are
per-minute windows).
"""

import json
import os
import sys
import time
import http.client
import ssl

PREVIEW = os.environ.get("PREVIEW_URL", "").rstrip("/")
SECRET = os.environ.get("BYPASS_SECRET", "")
LIMIT = 12

if not PREVIEW.startswith("https://") or "/api/pdf" in PREVIEW:
    print("Set PREVIEW_URL to the preview origin, e.g. https://quickcv-xxxx.vercel.app")
    sys.exit(2)
if not SECRET:
    print("Set BYPASS_SECRET (see docstring). Never commit or share it.")
    sys.exit(2)

host = PREVIEW.removeprefix("https://").split("/")[0]

payload = json.dumps({
    "fullName": "Rate Limit Probe",
    "title": "Designer",
    "email": "probe@example.com",
    "phone": "+238 991 00 00",
    "location": "Praia",
    "website": "",
    "summary": "Designer with measurable results in brand and web work.",
    "skills": ["Figma", "Branding"],
    "languages": ["Portuguese"],
    "experience": [{
        "id": "e1", "role": "Designer", "company": "Studio",
        "start": "2022", "end": "", "current": True,
        "description": "Grew engagement 40% through redesign work",
    }],
    "education": [{
        "id": "d1", "school": "UniCV", "degree": "Bachelor",
        "field": "Design", "start": "2018", "end": "2022", "description": "",
    }],
    "projects": [],
    "template": "professional",
    "accent": "#1e3a5f",
    "photo": "",
    "language": "en",
}).encode()

# Wait for a fresh limiter window (windows are aligned to epoch minutes).
now = time.time()
wait = 60 - (now % 60) + 1
print(f"Waiting {wait:.0f}s for a fresh rate-limit window...")
time.sleep(wait)

conn = http.client.HTTPSConnection(host, timeout=40, context=ssl.create_default_context())
results = []
for i in range(1, LIMIT + 3):  # LIMIT+2 requests: expect 200s then 429s
    conn.request(
        "POST",
        "/api/pdf",
        body=payload,
        headers={
            "Content-Type": "application/json",
            "x-vercel-protection-bypass": SECRET,
        },
    )
    resp = conn.getresponse()
    body = resp.read()
    results.append(resp.status)
    print(f"request {i:2d} -> {resp.status} {body[:5]!r}")

ok = results[:LIMIT] == [200] * LIMIT and results[LIMIT] == 429
print("THRESHOLD:", "PASS (1-12 = 200, 13 = 429) " if ok else f"FAIL {results}")
sys.exit(0 if ok else 1)
