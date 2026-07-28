from pathlib import Path

import imageio.v2 as imageio
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "public" / "media"
OUT = MEDIA / "humming-bird-intro.mp4"
W, H, FPS = 1280, 720, 24
SECONDS_PER_SCENE = 3

SCENES = [
    ("mirror.png", "WHO DO YOU SEE IN THE MIRROR?", "MEMORY MIRROR"),
    ("classroom.png", "THE FINAL EXAM IS OVER. SENIOR YEAR IS NOT.", "THE LAST EXAM"),
    ("hallway.png", "SEVEN FLOORS. NO WAY OUT.", "7F / NO EXIT"),
    ("diary.png", "RECOVER THE MEMORIES YOU LEFT BEHIND.", "XU YUAN'S DIARY"),
    ("scare.png", "ESCAPE BEFORE THE BELL RINGS.", "ESCAPE BEFORE THE BELL"),
]


def font(size: int, bold: bool = False):
    name = "msyhbd.ttc" if bold else "msyh.ttc"
    path = Path("C:/Windows/Fonts") / name
    return ImageFont.truetype(str(path), size)


def cover(image: Image.Image, zoom: float, offset_x: float) -> Image.Image:
    scale = max(W / image.width, H / image.height) * zoom
    resized = image.resize(
        (round(image.width * scale), round(image.height * scale)),
        Image.Resampling.LANCZOS,
    )
    max_x = max(0, resized.width - W)
    left = round(max_x * offset_x)
    top = max(0, (resized.height - H) // 2)
    return resized.crop((left, top, left + W, top + H))


writer = imageio.get_writer(
    OUT,
    fps=FPS,
    codec="libx264",
    quality=8,
    macro_block_size=None,
    ffmpeg_params=["-pix_fmt", "yuv420p", "-movflags", "+faststart"],
)

try:
    total_scene_frames = SECONDS_PER_SCENE * FPS
    for scene_index, (filename, caption, code) in enumerate(SCENES):
        base = Image.open(MEDIA / filename).convert("RGB")
        base = ImageEnhance.Contrast(base).enhance(1.12)
        base = ImageEnhance.Color(base).enhance(0.78)
        for i in range(total_scene_frames):
            t = i / max(1, total_scene_frames - 1)
            frame = cover(base, 1.02 + t * 0.08, 0.25 + t * 0.5)
            draw = ImageDraw.Draw(frame, "RGBA")

            draw.rectangle((0, 0, W, H), fill=(2, 4, 9, 60))
            draw.rectangle((0, H - 150, W, H), fill=(0, 0, 0, 150))
            draw.rectangle((55, H - 112, 61, H - 42), fill=(239, 50, 31, 255))
            draw.text((82, H - 110), caption, font=font(34, True), fill=(238, 236, 229, 255))
            draw.text((84, H - 62), code, font=font(15), fill=(132, 138, 149, 255))
            draw.text((55, 40), f"● REC   CAM 0{scene_index + 3}", font=font(14, True), fill=(239, 50, 31, 255))
            draw.text((W - 230, 40), "HUMMING BIRD", font=font(14, True), fill=(235, 235, 230, 220))

            fade_frames = 12
            alpha = 1.0
            if i < fade_frames:
                alpha = i / fade_frames
            elif i >= total_scene_frames - fade_frames:
                alpha = (total_scene_frames - 1 - i) / fade_frames
            if alpha < 1:
                black = Image.new("RGB", (W, H), "black")
                frame = Image.blend(black, frame, max(0, alpha))

            if i % 19 == 0:
                glitch = frame.crop((0, 250, W, 270))
                frame.paste(glitch, (12 if scene_index % 2 else -12, 250))

            writer.append_data(np.asarray(frame))
finally:
    writer.close()

print(OUT)
