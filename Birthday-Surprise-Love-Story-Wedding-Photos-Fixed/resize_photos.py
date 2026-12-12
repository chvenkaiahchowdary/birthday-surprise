#!/usr/bin/env python3
"""
Resize huge Main Photos images for web use and auto-generate photos.js
"""
import os
import subprocess
from PIL import Image

PHOTOS_DIR = "Photos/Main Photos"
OUTPUT_DIR = "Photos"
OUTPUT_FILE = "photos.js"

# Create optimized directory
os.makedirs(OUTPUT_DIR, exist_ok=True)

def resize_image(input_path, output_path, max_dim=1600):
    """Resize image to max dimension while maintaining aspect ratio"""
    try:
        with Image.open(input_path) as img:
            original_size = img.size
            img.thumbnail((max_dim, max_dim), Image.LANCZOS)
            img.save(output_path, "JPEG", quality=85, optimize=True)
            return True
    except Exception as e:
        print(f"⚠️ Error processing {input_path}: {e}")
        return False

def generate_photos_js():
    photos = []
    timeline_items = []

    # Get all image files from Main Photos folder
    image_files = []
    for fname in os.listdir(PHOTOS_DIR):
        if fname.lower().endswith(('.jpg', '.jpeg', '.png', 'heic', 'heif')):
            image_files.append(fname)

    image_files.sort()

    # Romantic captions
    captions = [
        "The Day We Met ❤️",
        "Our First Special Date ✨",
        "Our Wedding Day 💍",
        "Wonderful Moments Together 🌟",
        "Family Memories 👨‍👩‍👧‍👦",
        "Happy Birthday My Love! 🎉",
        "A Beautiful Memory 💖",
        "Forever With You ❤️",
        "Cherished Moment ✨",
        "My Love, Always 🌹",
        "A Lifetime of Love 💕",
        "Together Forever 🌟"
    ]

    # Timeline milestones
    timeline = [
        ("The Day We Met", "Our First Encounter",
         "The exact moment our eyes met and my heart knew you were someone extraordinarily special."),
        ("Our First Date", "Coffee & Endless Conversation",
         "Hours flew by like minutes as we shared our dreams, stories, and laughter."),
        ("Our Wedding Day", "The Best Day of My Life",
         "Standing by your side and promising forever to my absolute best friend and soulmate."),
        ("Adventures Together", "Exploring the World",
         "Every trip, every weekend getaway, and every quiet sunset is magical with you."),
        ("Family & Home", "Building Our Dream Life",
         "Creating a warm, joyful home filled with love, laughter, and beautiful cherished memories."),
        ("December 15, 2026", "Your Birthday Celebration",
         "Today we celebrate you—the wonderful, loving, radiant heart of our lives!"),
    ]

    # Process images
    for i, fname in enumerate(image_files):
        # Resize and save to optimized directory
        input_path = os.path.join(PHOTOS_DIR, fname)
        output_path = os.path.join(OUTPUT_DIR, fname)
        if resize_image(input_path, output_path):
            # Add to photos array
            photos.append({
                "url": f"Photos/Main Photos/{fname}",
                "caption": captions[i % len(captions)] if i < len(captions) else f"Special Memory {i+1} 💫"
            })

            # Add to timeline if we have enough photos
            if i < len(photos) and i < len(timeline):
                date, title, desc = timeline[i]
                photos.append({
                    "date": date,
                    "title": title,
                    "description": desc,
                    "image": f"Photos/Main Photos/{fname}"
                })
                timeline_items.append({
                    "date": date,
                    "title": title,
                    "description": desc,
                    "image": f"Photos/Main Photos/{fname}"
                })

    # Generate photos.js content
    content = f'''window.websiteConfig = {{
    // Wife's Name
    wifeName: "My Dearest Wife",

    // Birthday Date (Format: YYYY-MM-DDTHH:MM:SS)
    birthdayDate: "2026-12-15T00:00:00",

    // Love Letter Message
    letterMessage: "My Dearest Love,\\n\\nFrom the moment you came into my life, everything changed. Your smile lights up my darkest days, and your laughter is my favorite sound in the world. Thank you for your endless patience, your tender care, and the deep, beautiful love you give me every single day.\\n\\nOn your birthday, I want to remind you just how deeply cherished you are. You are my home, my peace, and my greatest adventure. I look forward to growing old with you, making a million more memories, and loving you more with every passing heartbeat.\\n\\nHappy Birthday, my love!",

    // Permanent Photos Gallery (Place your photos in Photos/ folder)
    photos: [{photos_json}],

    // Love Story Timeline Milestones
    timeline: [{timeline_json}],

    // Background Music path (Place your MP3 file in Photos/ folder)
    musicUrl: "Photos/Main Photos/birthday-music.mp3",

    // Final Surprise Message
    finalMessage: "My love, thank you for being the most amazing person in my life. Every day with you is a gift. I promise to always love you, cherish you, and celebrate you in every lifetime.",
    signatureName: "Forever Yours ❤️"
}};
'''

def format_photo(p):
    return f"{{ url: \"{p['url']}\", caption: \"{p['caption']}\" }}"

def format_timeline(t):
    return f"{{ date: \"{t['date']}\", title: \"{t['title']}\", description: \"{t['description']}\", image: \"{p['image']}\" }}"

photos_str = ",\\n        ".join(format_photo(p) for p in photos)
timeline_str = ",\\n        ".join(format_timeline(t) for t in timeline_items)

content = content.replace("{photos_json}", photos_str)
content = content.replace("{timeline_json}", timeline_str)

with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    f.write(content)

print(f"✓ Generated {OUTPUT_FILE} with {len(photos)} photos and {len(timeline_items)} timeline items.")
print(f"✓ Optimized images saved to {OUTPUT_DIR}/Main Photos/")