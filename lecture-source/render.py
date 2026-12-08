"""Build the Korean lecture MP4s, WebVTT captions, and site metadata on Windows.

Requires Pillow, imageio-ffmpeg, PowerShell, and the Microsoft Heami voice.
"""

import argparse
import json
import math
import re
import subprocess
import tempfile
import wave
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path

from imageio_ffmpeg import get_ffmpeg_exe
from PIL import Image, ImageDraw, ImageFont

SOURCE = Path(__file__).resolve().parent
SITE = SOURCE.parent
OUT = SITE / "lectures"
WINDOWS_FONTS = Path("C:/Windows/Fonts")
SIZE = (1280, 720)
RATE = 22050
NAVY = "#142943"
INK = "#172e46"
MUTED = "#4e687e"
TEAL = "#0b6771"
MINT = "#def4ef"
LINE = "#c9dce8"
BLUE = "#eaf2f9"
ORANGE = "#9e4d22"
ROLES = {
    "intro": "강의 시작", "compare": "개념 비교", "steps": "과정 따라가기",
    "grid": "표로 풀기", "matrix": "수치 읽기", "memory": "예제 계산",
    "quiz": "이해 확인", "recap": "핵심 정리",
}
PLAYFAIR = "ASINTORBCDEFGHJKLMPQUVWXY"
LETTERS = dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (
    "에이", "비", "시", "디", "이", "에프", "지", "에이치", "아이", "제이", "케이", "엘", "엠",
    "엔", "오", "피", "큐", "알", "에스", "티", "유", "브이", "더블유", "엑스", "와이", "지드",
)))
TERMS = {
    "NUL": "널", "NULL": "널", "Trojan": "트로이 목마", "IoT": "아이 오 티",
    "PoW": "작업 증명", "Kerberos": "커버로스", "nonce": "논스",
    "TLS": "티 엘 에스", "SET": "에스 이 티", "PKI": "피 케이 아이",
    "X.509": "엑스 오공구", "AEAD": "에이 이 에이 디", "RAG": "랙",
    "AES-GCM": "에이 이 에스, 지 시 엠", "SHA-256": "에스 에이치 에이, 이오육",
}


@lru_cache
def font(pixels, bold=False):
    return ImageFont.truetype(
        str(WINDOWS_FONTS / ("NotoSansKR-Bold.ttf" if bold else "NotoSansKR-Regular.ttf")), pixels
    )


def wrap(draw, text, face, width):
    """Wrap Korean on word breaks, with character breaks for single long words."""
    lines, line = [], ""
    for word in text.split():
        next_line = (line + " " + word).strip()
        if draw.textlength(next_line, font=face) <= width:
            line = next_line
            continue
        if line:
            lines.append(line)
            line = ""
        for character in word:
            if line and draw.textlength(line + character, font=face) > width:
                lines.append(line)
                line = ""
            line += character
    return lines + ([line] if line else [])


def write_text(draw, x, y, text, width, size, color=INK, bold=False, max_lines=3):
    while size > 15:
        face = font(size, bold)
        lines = wrap(draw, text, face, width)
        if len(lines) <= max_lines:
            break
        size -= 1
    face = font(size, bold)
    lines = wrap(draw, text, face, width)
    for line in lines:
        draw.text((x, y), line, font=face, fill=color, anchor="lt")
        y += int(size * 1.42)
    return y


def box(draw, rect, fill, outline=None, radius=16, width=1):
    draw.rounded_rectangle(rect, radius=radius, fill=fill, outline=outline, width=width)


def card(draw, rect, content, focused=False, size=29):
    x, y, right, bottom = rect
    warning = content.get("role") == "warning"
    tint = "#fff1e4" if warning else MINT
    stroke = "#bc7048" if warning else "#37898e"
    box(draw, rect, tint if focused else "#ffffff", stroke if focused else LINE,
        radius=15, width=2)
    if focused:
        box(draw, (x + 17, y + 16, x + 49, y + 21), stroke, radius=2)
    title_end = write_text(draw, x + 17, y + 32, content["label"], right - x - 34,
                           size, ORANGE if warning else TEAL, True, max_lines=2)
    detail_size = 25 if right - x >= 365 else 23
    if bottom - y < 135:
        detail_size = 19
    return write_text(draw, x + 17, title_end + 7, content["detail"], right - x - 34,
                      detail_size, MUTED, max_lines=3)


def arrow(draw, x, y, fill="#568699"):
    draw.line((x - 8, y, x + 8, y), fill=fill, width=3)
    draw.polygon(((x + 8, y), (x + 1, y - 5), (x + 1, y + 5)), fill=fill)


def symbol(draw, x, y, label, active):
    """Give repeated technical objects the same visual symbol across scenes."""
    color = "#157a7d" if active else "#7291aa"
    if any(word in label for word in ("인증서", "기록", "구매 정보", "서명")):
        box(draw, (x, y, x + 55, y + 65), "#ffffff", color, radius=5, width=3)
        for line in (16, 28, 40):
            draw.line((x + 11, y + line, x + 39, y + line), fill=color, width=3)
        draw.ellipse((x + 36, y + 42, x + 64, y + 68), fill=MINT, outline=color, width=3)
        draw.line((x + 42, y + 55, x + 48, y + 60, x + 57, y + 50), fill=color, width=3)
    elif "키" in label:
        draw.ellipse((x + 3, y + 7, x + 37, y + 41), fill=MINT, outline=color, width=4)
        draw.ellipse((x + 13, y + 17, x + 27, y + 31), fill="#fff", outline=color, width=2)
        draw.line((x + 34, y + 36, x + 63, y + 62, x + 72, y + 53), fill=color, width=5)
        draw.line((x + 54, y + 55, x + 62, y + 47), fill=color, width=5)
    elif any(word in label for word in ("암호화", "지불", "본문 보호", "복호화", "통신 보호")):
        draw.arc((x + 16, y, x + 54, y + 47), 180, 359, fill=color, width=5)
        box(draw, (x + 5, y + 24, x + 65, y + 67), MINT, color, radius=8, width=3)
        draw.ellipse((x + 31, y + 36, x + 39, y + 44), fill=color)
        draw.line((x + 35, y + 42, x + 35, y + 53), fill=color, width=4)
    elif "블록" in label:
        for dx, dy in ((19, 1), (10, 11), (1, 21)):
            box(draw, (x + dx, y + dy, x + dx + 43, y + dy + 42), "#fff", color, radius=6, width=3)
        draw.line((x + 11, y + 37, x + 31, y + 37), fill=color, width=3)
        draw.line((x + 11, y + 49, x + 26, y + 49), fill=color, width=3)
    elif any(word in label for word in ("단말", "기기", "브라우저", "사용자 앱", "상점 접속", "게이트웨이")):
        box(draw, (x, y + 3, x + 68, y + 53), "#fff", color, radius=6, width=3)
        draw.line((x + 25, y + 53, x + 25, y + 62, x + 43, y + 62, x + 43, y + 53), fill=color, width=3)
        draw.line((x + 14, y + 22, x + 30, y + 31, x + 47, y + 16, x + 55, y + 21), fill=color, width=3)


def regular_scene(draw, segment, cue, cue_count):
    cards = segment["cards"]
    focused = min(len(cards) - 1, cue * len(cards) // cue_count)
    gap = 28 if segment["kind"] == "steps" else 14
    card_width = (1148 - (len(cards) - 1) * gap) // len(cards)
    for index, content in enumerate(cards):
        x = 66 + index * (card_width + gap)
        active = index == focused or content.get("role") == "focus"
        text_end = card(draw, (x, 293, x + card_width, 548), content, active, size=31)
        if text_end <= 464:
            symbol(draw, x + card_width - 90, 466, content["label"], active)
        if segment["kind"] == "steps" and index:
            arrow(draw, x - gap // 2, 418, TEAL if index <= focused else "#7291aa")


def right_cards(draw, segment, cue, cue_count, x=542):
    cards = segment["cards"]
    gap = 9
    height = (306 - (len(cards) - 1) * gap) // len(cards)
    focused = min(len(cards) - 1, cue * len(cards) // cue_count)
    for index, content in enumerate(cards):
        y = 256 + (height + gap) * index
        if height < 108:
            warning = content.get("role") == "warning"
            box(draw, (x, y, 1214, y + height), MINT if index == focused else "#ffffff", LINE, radius=12)
            draw.text((x + 14, y + 11), content["label"], font=font(23, True),
                      fill=ORANGE if warning else TEAL, anchor="lt")
            write_text(draw, x + 14, y + 37, content["detail"], 1188 - x, 18, MUTED, max_lines=2)
        else:
            card(draw, (x, y, 1214, y + height), content, index == focused, size=24)


def playfair_result(pair):
    if len(pair) != 2 or len(set(pair)) != 2 or any(letter not in PLAYFAIR for letter in pair):
        return []
    a, b = [PLAYFAIR.index(letter) for letter in pair]
    row_a, col_a = divmod(a, 5)
    row_b, col_b = divmod(b, 5)
    if row_a == row_b:
        return [row_a * 5 + (col_a + 1) % 5, row_b * 5 + (col_b + 1) % 5]
    if col_a == col_b:
        return [((row_a + 1) % 5) * 5 + col_a, ((row_b + 1) % 5) * 5 + col_b]
    return [row_a * 5 + col_b, row_b * 5 + col_a]


def playfair_scene(draw, segment, cue, cue_count):
    pair = segment.get("pair", "").upper().replace("Z", "Q")
    targets = [PLAYFAIR.index(letter) for letter in pair if letter in PLAYFAIR]
    answer = playfair_result(pair) if segment["kind"] == "grid" and cue == cue_count - 1 else []
    for index, letter in enumerate(PLAYFAIR):
        row, col = divmod(index, 5)
        x, y = 66 + col * 82, 252 + row * 62
        chosen = index in targets
        calculated = index in answer
        box(draw, (x, y, x + 75, y + 54), MINT if chosen else "#ffffff",
            "#18828b" if calculated else LINE, radius=8, width=4 if calculated else 1)
        draw.text((x + 37, y + 27), "Q/Z" if letter == "Q" else letter, font=font(28, True),
                  fill=TEAL if chosen or calculated else INK, anchor="mm")
    right_cards(draw, segment, cue, cue_count, x=533)


def memory_scene(draw, segment, cue, cue_count):
    memory = segment["memory"]
    capacity, payload = memory["capacity"], memory["payload"]
    visible = capacity + (payload >= capacity)
    draw.text((67, 250), f"버퍼 {capacity}바이트", font=font(27, True), fill=TEAL, anchor="lt")
    for index in range(visible):
        x = 67 + index * 116
        overflow = index >= capacity
        fills = "#fff1e4" if overflow else MINT if index < payload else BLUE
        stroke = "#bc7048" if overflow else LINE
        box(draw, (x, 293, x + 105, 369), fills, stroke, radius=9, width=2)
        draw.text((x + 52, 330), "NUL" if index == payload else chr(65 + index),
                  font=font(23, True), fill=ORANGE if overflow else INK, anchor="mm")
        draw.text((x + 52, 392), str(index + 1) + "칸", font=font(18), fill=MUTED, anchor="mm")
    cards = segment["cards"]
    card_width = (1148 - 12 * (len(cards) - 1)) // len(cards)
    active = min(len(cards) - 1, cue * len(cards) // cue_count)
    for index, content in enumerate(cards):
        x = 66 + index * (card_width + 12)
        box(draw, (x, 425, x + card_width, 555), MINT if index == active else "#ffffff", LINE, radius=12)
        title_end = write_text(draw, x + 15, 442, content["label"], card_width - 30, 26, TEAL, True, 2)
        write_text(draw, x + 15, title_end + 4, content["detail"], card_width - 30, 22, MUTED, 2)


def matrix_scene(draw, segment, cue, cue_count):
    labels = ("공격 탐지", "공격 미탐지", "정상 오탐", "정상 통과")
    for index, count in enumerate(segment["matrix"]):
        row, col = divmod(index, 2)
        x, y = 65 + col * 209, 257 + row * 149
        box(draw, (x, y, x + 194, y + 134), MINT if index == 0 else "#fff",
            LINE, radius=12)
        write_text(draw, x + 15, y + 16, labels[index], 166, 23, TEAL, True)
        draw.text((x + 15, y + 64), str(count), font=font(45, True), fill=INK, anchor="lt")
    right_cards(draw, segment, cue, cue_count, x=529)


def visual(course, segment_index, cue, cue_count):
    segment = course["segments"][segment_index]
    kind = segment["kind"]
    image = Image.new("RGB", SIZE, "#eef4fa")
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, SIZE[0], 83), fill=NAVY)
    draw.text((54, 25), "보안 학습실", font=font(25, True), fill="#e6fffd", anchor="lt")
    heading = f"{course['chapter']}장"
    if not course["title"].startswith(heading):
        heading += " " + course["title"]
    else:
        heading = course["title"]
    draw.text((1218, 26), heading, font=font(21),
              fill="#ccdfed", anchor="rt")
    step = (segment_index + min(1, (cue + 1) / cue_count)) / len(course["segments"])
    draw.rectangle((0, 83, SIZE[0], 87), fill="#b9d3df")
    draw.rectangle((0, 83, round(SIZE[0] * step), 87), fill="#239289")
    draw.text((66, 123), ROLES[kind], font=font(22, True), fill=TEAL, anchor="lt")
    write_text(draw, 66, 160, segment["title"], 1148, 51, INK, True, 2)
    if segment.get("pair") and kind in {"grid", "quiz"}:
        playfair_scene(draw, segment, cue, cue_count)
    elif kind == "matrix":
        matrix_scene(draw, segment, cue, cue_count)
    elif kind == "memory":
        memory_scene(draw, segment, cue, cue_count)
    else:
        regular_scene(draw, segment, cue, cue_count)
    if segment.get("note"):
        box(draw, (66, 576, 1214, 636), "#dfeef3", radius=10)
        write_text(draw, 83, 591, segment["note"], 1116, 23, TEAL, True, 2)
    return image


def spoken(text):
    text = text.replace("→", " 다음 ").replace("×", " 곱하기 ").replace("÷", " 나누기 ")
    for term, expression in TERMS.items():
        text = re.sub(r"(?<![A-Za-z0-9])" + re.escape(term) + r"(?![A-Za-z0-9])", expression, text)
    return re.sub(r"(?<![A-Za-z0-9])[A-Z]{1,6}(?![A-Za-z0-9])",
                  lambda match: " ".join(LETTERS[letter] for letter in match[0]), text)


def cues(text):
    return [sentence for sentence in re.split(r"(?<=[.!?])\s+", text.strip()) if sentence]


def stamp(seconds):
    ms = round(seconds * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02}.{ms % 1000:03}"


def render(course, scratch_root):
    chapter = course["chapter"]
    prefix = f"lecture-{chapter:02}"
    folder = scratch_root / prefix
    folder.mkdir()
    jobs, frames, cuts = [], [], []
    for segment_index, segment in enumerate(course["segments"]):
        sentences = cues(segment["narration"])
        for cue_index, sentence in enumerate(sentences):
            id_ = f"{segment_index:02}-{cue_index:02}"
            frame, audio = folder / f"{id_}.png", folder / f"{id_}.wav"
            image = visual(course, segment_index, cue_index, len(sentences))
            image.save(frame)
            frames.append((frame, audio, sentence, cue_index, len(sentences), segment_index))
            jobs.append({"path": str(audio), "text": spoken(sentence)})
    visual(course, 0, 0, 1).save(OUT / (prefix + ".jpg"), quality=89, optimize=True)
    manifest = folder / "voice.json"
    manifest.write_text(json.dumps(jobs, ensure_ascii=False), encoding="utf-8")
    subprocess.run(
        ["pwsh", "-NoProfile", "-File", str(SOURCE / "speak.ps1"), "-Manifest", str(manifest)],
        check=True,
    )

    sound = folder / "lecture.wav"
    vtt = ["WEBVTT", ""]
    concat = ["ffconcat version 1.0"]
    counter = 0
    with wave.open(str(sound), "wb") as output:
        output.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        for frame, audio, text, cue_index, cue_count, segment_index in frames:
            before = round(RATE * (0.28 if cue_index == 0 else 0.085))
            entire_scene = cue_index + 1 == cue_count
            kind = course["segments"][segment_index]["kind"]
            after = round(RATE * (3.15 if entire_scene and kind == "quiz" else 0.44 if entire_scene else 0.055))
            if cue_index == 0:
                cuts.append({"title": course["segments"][segment_index]["title"], "time": round(counter / RATE, 2)})
            with wave.open(str(audio), "rb") as speech:
                assert (speech.getnchannels(), speech.getsampwidth(), speech.getframerate()) == (1, 2, RATE)
                speech_frames = speech.getnframes()
                assert speech_frames > RATE / 4, f"Empty speech in {audio}"
                output.writeframes(b"\0\0" * before)
                output.writeframes(speech.readframes(speech_frames))
                output.writeframes(b"\0\0" * after)
            frame_total = before + speech_frames + after
            vtt.extend([stamp((counter + before) / RATE) + " --> " + stamp((counter + frame_total) / RATE), text, ""])
            concat.extend([f"file '{frame.name}'", "option framerate 1000", f"duration {frame_total / RATE:.6f}"])
            counter += frame_total
    concat.extend([f"file '{frames[-1][0].name}'", "option framerate 1000"])
    concat_file = folder / "lecture.ffconcat"
    concat_file.write_text("\n".join(concat) + "\n", encoding="utf-8")
    (OUT / (prefix + ".ko.vtt")).write_text("\n".join(vtt).rstrip() + "\n", encoding="utf-8")
    duration = counter / RATE
    video = OUT / (prefix + ".mp4")
    subprocess.run([
        get_ffmpeg_exe(), "-hide_banner", "-loglevel", "error", "-y",
        "-f", "concat", "-safe", "0", "-i", str(concat_file), "-i", str(sound),
        "-t", f"{duration:.3f}", "-c:v", "libx264", "-preset", "fast", "-threads", "2",
        "-r", "12", "-crf", "21", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart", str(video)
    ], check=True)
    print(f"chapter {chapter}: {duration:.1f}s, {video.stat().st_size / 1024 / 1024:.1f} MiB", flush=True)
    return chapter, {
        "title": course["title"], "subtitle": course["subtitle"], "lesson": course["lesson"],
        "duration": math.ceil(duration), "segments": cuts,
        "video": f"./lectures/{prefix}.mp4", "poster": f"./lectures/{prefix}.jpg",
        "captions": f"./lectures/{prefix}.ko.vtt",
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("chapters", type=int, nargs="*", default=list(range(5, 11)))
    args = parser.parse_args()
    ids = args.chapters or list(range(5, 11))
    OUT.mkdir(exist_ok=True)
    courses = [json.loads((SOURCE / (str(id_) + ".json")).read_text(encoding="utf-8-sig")) for id_ in ids]
    with tempfile.TemporaryDirectory(prefix="security-lecture-") as scratch:
        with ThreadPoolExecutor(max_workers=3) as pool:
            entries = dict(pool.map(lambda course: render(course, Path(scratch)), courses))
    metadata = SITE / "lectures.js"
    existing = json.loads(metadata.read_text(encoding="utf-8").removeprefix("window.LECTURES = ").strip().removesuffix(";")) if metadata.exists() else {}
    existing.update({str(key): value for key, value in entries.items()})
    metadata.write_text("window.LECTURES = " + json.dumps(existing, ensure_ascii=False, indent=2) + ";\n",
                        encoding="utf-8")


if __name__ == "__main__":
    main()
