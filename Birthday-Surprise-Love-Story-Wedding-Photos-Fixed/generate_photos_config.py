#!/usr/bin/env python3
"""
Auto-generate photos.js from actual photos in the Photos/ folder.
Run this script after adding your photos to create the config automatically.
"""
import os

PHOTOS_DIR = "Photos"
OUTPUT_FILE = "photos.js"

# Supported image extensions (including HEIC from iPhone)
IMAGE_EXTS = ('.jpg', '.jpeg', '.png', '.webp', '.heic', '.HEIC', '.JPG', '.JPEG', '.PNG', '.WEBP')

# Romantic caption templates
CAPTIONS = [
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
    "Together Forever 🌟",
]

# Timeline milestones
TIMELINE = [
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

def generate_config():
    photos = []
    timeline_items = []

    # Scan Photos directory
    if os.path.isdir(PHOTOS_DIR):
        image_files = sorted([
            f for f in os.listdir(PHOTOS_DIR)
            if f.lower().endswith(IMAGE_EXTS) and not f.startswith('.')
        ])

        for i, fname in enumerate(image_files):
            photos.append({
                "url": f"Photos/{fname}",
                "caption": CAPTIONS[i % len(CAPTIONS)],
                "isLocal": True,
            })

        # Build timeline using available photos
        for i, milestone in enumerate(TIMELINE):
            date, title, desc = milestone
            img = photos[i % len(photos)]["url"] if photos else ""
            timeline_items.append({
                "date": date,
                "title": title,
                "description": desc,
                "image": img,
            })
    else:
        print(f"Warning: {PHOTOS_DIR}/ folder not found!")

    # Build photos.js content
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
    musicUrl: "Photos/birthday-music.mp3",

    // Final Surprise Message
    finalMessage: "My love, thank you for being the most amazing person in my life. Every day with you is a gift. I promise to always love you, cherish you, and celebrate you in every lifetime.",
    signatureName: "Forever Yours ❤️"
}};
'''

    def format_photo(p):
        return f"{{ url: \"{p['url']}\", caption: \"{p['caption']}\" }}"

    def format_timeline(t):
        return f"{{ date: \"{t['date']}\", title: \"{t['title']}\", description: \"{t['description']}\", image: \"{t['image']}\" }}"

    photos_str = ",\\n        ".join(format_photo(p) for p in photos)
    timeline_str = ",\\n        ".join(format_timeline(t) for t in timeline_items)

    content = content.replace("{photos_json}", photos_str)
    content = content.replace("{timeline_json}", timeline_str)

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write(content)

    print(f"✓ Generated {OUTPUT_FILE} with {len(photos)} photos and {len(timeline_items)} timeline milestones.")
    print(f"✓ Photos found in {PHOTOS_DIR}/:")
    for p in photos:
        print(f"   - {p['url']}")


if __name__ == "__main__":
    generate_config()