from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "resources"
OUT.mkdir(parents=True, exist_ok=True)
SIZE = 1024
image = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
draw = ImageDraw.Draw(image)

# Neutral rounded tile.
draw.rounded_rectangle((32, 32, 992, 992), radius=220, fill="#dbeafe")
draw.rounded_rectangle((50, 50, 974, 974), radius=202, fill="#f0f7ff")

# Soft document shadow, drawn entirely in code.
shadow = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
shadow_draw = ImageDraw.Draw(shadow)
shadow_draw.rounded_rectangle((244, 144, 798, 910), radius=58, fill=(15, 23, 42, 45))
shadow = shadow.filter(ImageFilter.GaussianBlur(24))
image.alpha_composite(shadow)
draw = ImageDraw.Draw(image)

# Document and folded corner.
doc = (232, 122, 786, 894)
draw.rounded_rectangle(doc, radius=56, fill="#ffffff", outline="#334155", width=22)
draw.polygon([(618, 136), (618, 338), (772, 338)], fill="#bfdbfe")
draw.line([(618, 136), (618, 338), (772, 338)], fill="#334155", width=22, joint="curve")
draw.line([(618, 136), (772, 338)], fill="#334155", width=22)

# Spreadsheet grid: blue header, three columns and three body rows.
left, top, right, bottom = 314, 424, 704, 736
header_bottom = 504
column_1, column_2 = 444, 574
row_1, row_2 = 582, 660
draw.rounded_rectangle((left, top, right, bottom), radius=20, fill="#eff6ff")
draw.rounded_rectangle((left, top, right, header_bottom), radius=20, fill="#2563eb")
draw.rectangle((left, header_bottom - 20, right, header_bottom), fill="#2563eb")
draw.rounded_rectangle((left, top, right, bottom), radius=20, outline="#1d4ed8", width=12)
for x in (column_1, column_2):
    draw.line((x, top + 6, x, bottom - 6), fill="#60a5fa", width=10)
for y in (header_bottom, row_1, row_2):
    draw.line((left + 6, y, right - 6, y), fill="#60a5fa", width=10)

# Two neutral metadata strokes below the table.
draw.rounded_rectangle((314, 788, 704, 814), radius=13, fill="#bfdbfe")
draw.rounded_rectangle((314, 836, 594, 862), radius=13, fill="#dbeafe")

png = OUT / "icon-source.png"
image.save(png, "PNG", optimize=True)
(ROOT / "app/resources/icon-source.png").write_bytes(png.read_bytes())
print(png)
