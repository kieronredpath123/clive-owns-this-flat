"""Post the next approved episode to TikTok through Upload-Post.

python engine/post.py next         prints the next approved, unposted, animated episode (nothing if none)
python engine/post.py send <id>    posts out/<id>/video.mp4 and records it in posted.json

Needs UPLOAD_POST_API_KEY and UPLOAD_POST_USER (the new account's own Upload-Post profile,
never FinShorts' profile). An episode is only ever posted when Kieron has approved it.
"""
import json
import os
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
API = "https://api.upload-post.com/api"
LOG = ROOT / "posted.json"


def posted():
    return json.loads(LOG.read_text()) if LOG.exists() else {}


def script(ep):
    return json.loads((ROOT / "episodes" / ep / "script.json").read_text())


def next_up():
    done = posted()
    for d in sorted((ROOT / "episodes").iterdir()):
        if d.name not in done and (d / "shots.js").exists() and script(d.name).get("approved") is True:
            return d.name


def record(ep, **entry):
    log = posted()
    log[ep] = {"at": datetime.now(timezone.utc).isoformat(timespec="seconds"), **entry}
    LOG.write_text(json.dumps(log, indent=1) + "\n")


def send(ep):
    s = script(ep)
    if s.get("approved") is not True:
        sys.exit(f"{ep} is not approved")
    if ep in posted():
        sys.exit(f"{ep} was already posted")
    headers = {"Authorization": f"Apikey {os.environ['UPLOAD_POST_API_KEY']}"}
    data = [("user", os.environ["UPLOAD_POST_USER"]), ("platform[]", "tiktok"),
            ("title", s["caption"] + " " + " ".join("#" + h for h in s["hashtags"])),
            ("privacy_level", "PUBLIC_TO_EVERYONE"), ("is_aigc", "true"),
            ("disable_duet", "false"), ("disable_stitch", "false"), ("disable_comment", "false"),
            ("cover_timestamp", "1000"), ("async_upload", "true")]
    with open(ROOT / "out" / ep / "video.mp4", "rb") as f:
        r = requests.post(f"{API}/upload", headers={**headers, "Idempotency-Key": f"clive-{ep}"}, data=data,
                          files={"video": (f"{ep}.mp4", f, "video/mp4")}, timeout=600)
    if r.status_code >= 400:
        sys.exit(f"Upload-Post refused {ep}: HTTP {r.status_code}")
    req = r.json().get("request_id")
    # recorded before waiting, so a timeout can never lead to a second post
    record(ep, status="submitted", request_id=req)
    for _ in range(40):
        time.sleep(15)
        body = requests.get(f"{API}/uploadposts/status", headers=headers, params={"request_id": req}, timeout=30).json()
        if body.get("status") in ("completed", "failed"):
            res = (body.get("results") or [{}])[0]
            record(ep, status="posted" if res.get("success") else "failed", request_id=req,
                   url=res.get("post_url"), error=res.get("error_message"))
            print(ep, "posted" if res.get("success") else f"failed: {res.get('error_message')}")
            return 0 if res.get("success") else 1
    print(ep, "still processing at Upload-Post; check it by hand")
    return 1


if __name__ == "__main__":
    if sys.argv[1] == "next":
        print(next_up() or "")
    else:
        sys.exit(send(sys.argv[2]))
