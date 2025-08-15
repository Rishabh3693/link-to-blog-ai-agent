# main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from youtube_transcript_api import YouTubeTranscriptApi, TranscriptsDisabled, NoTranscriptFound
import yt_dlp
import re
import os
from blog_writer import generate_blog_post
from script_writer import generate_script
from sumarizer import generate_summary
app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080"],  # Next.js origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class VideoRequest(BaseModel):
    url: str

def extract_video_id(url: str):
    # Works for YouTube full links & shorts
    match = re.search(r"(?:v=|\/)([0-9A-Za-z_-]{11})", url)
    if match:
        return match.group(1)
    return None

def fetch_youtube_transcript(video_id: str):
    try:
        ytt = YouTubeTranscriptApi()
        fetched = ytt.fetch(video_id, languages=["en"])

        # If the fetched object exposes a raw/dict form, use it first
        if hasattr(fetched, "to_raw_data"):
            raw = fetched.to_raw_data()  # sometimes returns list of dicts
            texts = [item.get("text", "") for item in raw if item.get("text")]
            return " ".join(texts) if texts else None

        # Otherwise safely handle snippet objects or dicts
        texts = []
        for snippet in fetched:
            if isinstance(snippet, dict):
                text = snippet.get("text", "")
            else:
                text = getattr(snippet, "text", "")  # FetchedTranscriptSnippet -> .text
            if text:
                texts.append(text)
        return " ".join(texts) if texts else None

    except Exception as e:
        # Optional: log e for debugging
        print("Transcript fetch error:", e)
        return None

def download_audio(url: str, output_path="downloads/audio.mp3"):
    ydl_opts = {
        'format': 'bestaudio/best',
        'outtmpl': output_path,
        'postprocessors': [{
            'key': 'FFmpegExtractAudio',
            'preferredcodec': 'mp3',
            'preferredquality': '192',
        }]
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        ydl.download([url])
    return output_path

@app.post("/process-video")
def process_video(request: VideoRequest):
    video_id = extract_video_id(request.url)
    if not video_id:
        raise HTTPException(status_code=400, detail="Invalid YouTube URL")

    transcript = fetch_youtube_transcript(video_id)
    if transcript:
        blog_post = generate_blog_post(transcript)  # Generate blog post
        summary = generate_summary(transcript)      # Generate summary
        script = generate_script(transcript)        # Generate script

        return {
            "status": "success",
            "type": "transcript",
            "content": transcript,
            "blog_post": blog_post,
            "summary": summary,
            "script": script
        }
    
    audio_file = download_audio(request.url)
    return {"status": "success", "type": "audio", "file_path": audio_file}

