"""Uploads every job in job.json to YouTube with the owner's own Google API project.
job.json: {"id": "...", "jobs": [{"channel": "main|2.0|5.0|19.0|20.0", "video_url": "...", "title": "...",
           "description": "...", "tags": [...], "privacy": "public"}]}
Refresh tokens come from repo secrets (YT_RT_MAIN, YT_RT_2, ...). Writes result.json."""
import json, os, urllib.request, urllib.parse, tempfile

RT = {"main": "RT_MAIN", "2.0": "RT_2", "5.0": "RT_5", "19.0": "RT_19", "20.0": "RT_20"}

def token(rt):
    data = urllib.parse.urlencode({"client_id": os.environ["CLIENT_ID"], "client_secret": os.environ["CLIENT_SECRET"],
                                   "refresh_token": rt, "grant_type": "refresh_token"}).encode()
    return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", data))["access_token"]

def upload(job):
    rt = os.environ.get(RT[job["channel"]], "")
    if not rt:
        return {"ok": False, "error": "no refresh token secret for " + job["channel"]}
    at = token(rt)
    path = tempfile.mktemp(suffix=".mp4")
    urllib.request.urlretrieve(job["video_url"], path)
    size = os.path.getsize(path)
    meta = {"snippet": {"title": job["title"][:100], "description": job.get("description", ""), "tags": job.get("tags") or [],
                        "categoryId": "27", "defaultLanguage": "hi", "defaultAudioLanguage": "hi"},
            "status": {"privacyStatus": job.get("privacy", "public"), "selfDeclaredMadeForKids": False}}
    req = urllib.request.Request("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
                                 data=json.dumps(meta).encode(), method="POST",
                                 headers={"Authorization": "Bearer " + at, "Content-Type": "application/json; charset=UTF-8",
                                          "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)})
    loc = urllib.request.urlopen(req).headers["Location"]
    with open(path, "rb") as f:
        put = urllib.request.Request(loc, data=f.read(), method="PUT", headers={"Content-Type": "video/mp4"})
        res = json.load(urllib.request.urlopen(put))
    return {"ok": True, "id": res["id"], "url": "https://www.youtube.com/watch?v=" + res["id"],
            "privacy": res.get("status", {}).get("privacyStatus")}

job = json.load(open("job.json"))
out = {"id": job.get("id"), "results": []}
for j in job.get("jobs", []):
    try:
        r = upload(j)
    except urllib.error.HTTPError as e:
        r = {"ok": False, "error": f"HTTP {e.code}: {e.read().decode()[:400]}"}
    except Exception as e:
        r = {"ok": False, "error": str(e)[:400]}
    r["channel"] = j["channel"]; r["title"] = j["title"]
    out["results"].append(r); print(r)
json.dump(out, open("result.json", "w"), ensure_ascii=False, indent=1)
