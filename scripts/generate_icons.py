#!/usr/bin/env python3
"""
힐스테이트 도원 센트럴 – 파비콘 / 홈아이콘 / OG 썸네일 생성

원본: attachments/2026-12-14/웹용-힐스-*.jpg (힐스테이트 스크립트 'H' 로고)
출력:
  app/favicon.ico      16 · 32 · 48 · 64 멀티사이즈
  app/icon.png         192×192
  app/apple-icon.png   180×180
  public/icon-512.png  512×512 (매니페스트용)
  public/og-image.png  1200×630
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent / "attachments/2026-12-14/웹용-힐스-47e34399fc354064894bcc6c400ce51b.jpg"
FONT = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"

NAVY = (14, 26, 49)
GOLD = (212, 175, 55)
LOGO_RED = (150, 30, 30)
WHITE = (255, 255, 255)


def logo_rgba() -> Image.Image:
    """JPEG 로고를 잡음 없는 RGBA(단색 + 알파)로 정리하고 여백을 잘라낸다."""
    im = Image.open(SRC).convert("RGB")
    a = np.asarray(im).astype(np.float32)
    lum = a @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
    # 흰 배경(>=248)은 투명, 진한 획(<=70)은 불투명
    alpha = np.clip((250.0 - lum) / (250.0 - 70.0), 0.0, 1.0) * 255.0
    alpha[alpha < 10] = 0.0
    rgba = np.zeros((a.shape[0], a.shape[1], 4), dtype=np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = LOGO_RED
    rgba[..., 3] = alpha.astype(np.uint8)
    out = Image.fromarray(rgba, "RGBA")
    return out.crop(out.getchannel("A").getbbox())


def square_icon(
    logo: Image.Image,
    size: int,
    pad_ratio: float,
    curve: tuple[float, float] | None = None,
    dilate: int = 0,
) -> Image.Image:
    """정사각 흰 배경에 로고를 가운데·여백 균형 있게 배치.

    curve=(lo, hi) 는 작은 크기용 대비 곡선(투명~불투명 구간을 잘라냄),
    dilate 는 작은 크기에서 사라지는 가는 획을 살리기 위한 두께 보정(1/1024 단위).
    """
    # 큰 캔버스에서 계산한 뒤 마지막에 축소 → 16px 에서도 형태가 뭉개지지 않음
    work = 1024
    box = int(work * (1 - 2 * pad_ratio))
    scale = min(box / logo.width, box / logo.height)
    w, h = max(1, round(logo.width * scale)), max(1, round(logo.height * scale))
    mark = logo.resize((w, h), Image.LANCZOS)
    if dilate:
        mark.putalpha(mark.getchannel("A").filter(ImageFilter.MaxFilter(dilate * 2 + 1)))
    canvas = Image.new("RGBA", (work, work), WHITE + (255,))
    canvas.alpha_composite(mark, ((work - w) // 2, (work - h) // 2))
    small = canvas.convert("RGB").resize((size, size), Image.LANCZOS)
    if curve:
        # 흰 배경과 붉은 획의 알파를 복원한 뒤 대비 곡선 적용 → 작은 크기에서도 획이 살아남는다
        arr = np.asarray(small).astype(np.float32)
        l = arr @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
        l_ink = float(np.array(LOGO_RED, dtype=np.float32) @ np.array([0.299, 0.587, 0.114], dtype=np.float32))
        a = np.clip((255.0 - l) / (255.0 - l_ink), 0.0, 1.0)
        lo, hi = curve
        a = np.clip((a - lo) / (hi - lo), 0.0, 1.0)[..., None]
        arr = WHITE * (1 - a) + np.array(LOGO_RED, dtype=np.float32) * a
        small = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")
    return small


def font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT, size)


def rounded(draw: ImageDraw.ImageDraw, box, radius, fill=None, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def og_image(logo: Image.Image) -> Image.Image:
    """카카오톡·문자 공유용 1200×630 썸네일 (좌: 네이비 브랜드 패널 / 우: 조감도)."""
    W, H = 1200, 630
    PANEL = 432

    img = Image.new("RGB", (W, H), NAVY)

    # ── 오른쪽: 조감도 (타워가 살아남도록 크롭)
    photo = Image.open(ROOT / "public/images/hero-cover.webp").convert("RGB")
    pw = W - PANEL + 40
    scale = max(pw / photo.width, H / photo.height)
    sw, sh = round(photo.width * scale), round(photo.height * scale)
    photo = photo.resize((sw, sh), Image.LANCZOS)
    left = int((sw - pw) * 0.46)
    top = int((sh - H) * 0.34)
    photo = photo.crop((left, top, left + pw, top + H))
    img.paste(photo, (PANEL - 40, 0))

    # 사진 왼쪽을 패널 색으로 부드럽게 연결
    blend_w = 150
    arr = np.asarray(img).astype(np.float32)
    for i in range(blend_w):
        t = i / blend_w
        x = PANEL - 40 + i
        arr[:, x] = arr[:, x] * t + np.array(NAVY, dtype=np.float32) * (1 - t)
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")

    d = ImageDraw.Draw(img)
    # 사진 위 하단 살짝 어둡게 (HILLSTATE 워터마크 가독성)
    d.text((W - 56, H - 40), "HILLSTATE", font=font(19), fill=(210, 216, 226), anchor="rs")

    # ── 왼쪽 브랜드 패널
    d.rectangle((PANEL, 0, PANEL + 2, H), fill=(38, 52, 78))
    d.rectangle((PANEL, 92, PANEL + 2, 176), fill=GOLD)

    card = (64, 64, 64 + 132, 64 + 82)
    rounded(d, card, 12, fill=WHITE)
    inner_h = 46
    lw = round(logo.width * inner_h / logo.height)
    mark = logo.resize((lw, inner_h), Image.LANCZOS)
    img.paste(mark, (card[0] + (132 - lw) // 2, card[1] + (82 - inner_h) // 2), mark)

    d.text((64, 178), "HILLSTATE  도원 센트럴", font=font(17), fill=GOLD)

    d.text((62, 228), "힐스테이트", font=font(56), fill=WHITE, stroke_width=1, stroke_fill=WHITE)
    d.text((62, 296), "도원 센트럴", font=font(56), fill=WHITE, stroke_width=1, stroke_fill=WHITE)

    d.rectangle((64, 386, 128, 390), fill=GOLD)

    d.text((64, 406), "대구 중구 도원동 1,150세대", font=font(23), fill=(226, 231, 240))
    d.text((64, 440), "25평형 2억대 · 즉시 입주", font=font(23), fill=(226, 231, 240))

    d.text((64, 516), "분양 문의", font=font(18), fill=(196, 203, 216))
    d.text((62, 542), "1800-1995", font=font(40), fill=GOLD, stroke_width=1, stroke_fill=GOLD)

    return img


def main():
    logo = logo_rgba()
    app = ROOT / "app"

    # 작은 크기는 대비를 보강하고 여백을 줄여 획을 살린다
    icon_16 = square_icon(logo, 16, pad_ratio=0.05, curve=(0.16, 0.56), dilate=3)
    icon_32 = square_icon(logo, 32, pad_ratio=0.07, curve=(0.10, 0.62))
    icon_48 = square_icon(logo, 48, pad_ratio=0.09, curve=(0.04, 0.85))
    icon_64 = square_icon(logo, 64, pad_ratio=0.10, curve=(0.0, 0.95))
    icon_128 = square_icon(logo, 128, pad_ratio=0.12)
    icon_192 = square_icon(logo, 192, pad_ratio=0.14)
    icon_180 = square_icon(logo, 180, pad_ratio=0.14)
    icon_256 = square_icon(logo, 256, pad_ratio=0.15)
    icon_512 = square_icon(logo, 512, pad_ratio=0.16)

    icon_192.save(app / "icon.png", optimize=True)
    icon_180.save(app / "apple-icon.png", optimize=True)
    icon_512.save(ROOT / "public/icon-512.png", optimize=True)

    # 16·32·48·64px 프레임은 각각 따로 그려 넣고(획 보강), 나머지는 256px 에서 축소
    # (Turbopack 은 ICO 내부 PNG 프레임이 RGBA 이기를 요구한다)
    layers = [im.convert("RGBA") for im in (icon_16, icon_32, icon_48, icon_64, icon_128, icon_256)]
    layers[-1].save(
        app / "favicon.ico",
        format="ICO",
        sizes=[im.size for im in layers],
        append_images=layers,
    )

    og = og_image(logo)
    og.save(ROOT / "public/og-image.png", optimize=True)

    print("generated:", *(str(p.relative_to(ROOT)) for p in [
        app / "favicon.ico", app / "icon.png", app / "apple-icon.png",
        ROOT / "public/icon-512.png", ROOT / "public/og-image.png"]))


if __name__ == "__main__":
    main()
