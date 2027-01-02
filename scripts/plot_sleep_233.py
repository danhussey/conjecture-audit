"""Redraw the two #233 regional comparison figures from exported CSVs with Pillow."""
import csv
from pathlib import Path
from statistics import mean, median
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
assets = root / 'assets'
ink, blue, red, grey, rule, air_col = '#1d1f24', '#385977', '#b83a1d', '#535964', '#d7d0c7', '#8b8378'


def data(key):
    with (root / 'reproduce/data' / ('c233_sleep_' + key + '.csv')).open() as f:
        return list(csv.DictReader(f))


def label(x, y, s, size=22, color=ink, anchor='lm', serif=False):
    face = 'newsreader-regular' if serif else 'inter-variable'
    font = ImageFont.truetype(str(assets / 'fonts' / (face + '.ttf')), size * 2)
    draw.text((x * 2, y * 2), s, font=font, fill=color, anchor=anchor)


def line(x, y, xx, yy, color=rule, width=1):
    draw.line((x*2, y*2, xx*2, yy*2), fill=color, width=width*2)


def dashed_line(x, y, xx, yy, color=air_col, width=2, dash=8, gap=6):
    dx, dy = xx - x, yy - y
    dist = (dx*dx + dy*dy) ** 0.5
    if dist == 0:
        return
    step = dash + gap
    pos = 0.0
    while pos < dist:
        end = min(dist, pos + dash)
        t0, t1 = pos / dist, end / dist
        line(x + dx * t0, y + dy * t0, x + dx * t1, y + dy * t1, color, width)
        pos += step


def dot(x, y, color, radius=7):
    draw.ellipse(((x-radius)*2, (y-radius)*2, (x+radius)*2, (y+radius)*2), fill=color, outline='white', width=2)


def chart(num, title, caption, footer):
    global canvas, draw
    canvas = Image.new('RGB', (3200, 1800), '#faf8f4')
    draw = ImageDraw.Draw(canvas)
    label(60, 54, f'CONJECTURE AUDIT    /    #233      +      FIGURE {num}', 17, grey)
    label(60, 122, title, 49, serif=True)
    label(60, 179, caption, 23, grey)
    line(60, 220, 1540, 220)
    line(60, 815, 1540, 815)
    label(60, 855, footer, 18, grey)


def save(name):
    canvas.save(assets / 'cards_hires' / (name + '.png'))
    canvas.resize((1600, 900), Image.Resampling.LANCZOS).save(assets / 'cards' / (name + '.webp'), quality=93)


# Figure 2: Slopegraph (peak |r|, cortical vs fluid proxy, n = 10)
sleep = data('cohort')
pairs = [(float(r['env_phi_gm_peak_abs_r']), float(r['env_phi_csf_peak_abs_r']), r) for r in sleep]
chart(
    2,
    'Peak correlations were higher in the fluid region',
    'Each line joins one person’s two peak correlations (strongest delay selected separately per region). y-axis starts at 0.02.',
    'OpenNeuro ds005127   /   10 recordings   /   Regional proxies defined by intensity & location   /   Note: separate 127-scan analysis not plotted here',
)
label(280, 277, 'Cortical proxy', 28, blue, 'mm')
label(848, 277, 'Fluid proxy', 28, red, 'mm')
for i in range(2, 17, 2):
    y = 770 - (i - 2) * 32
    line(150, y, 955, y)
    label(130, y, f'{i/100:.2f}', 19, grey, 'rm')
# Draw axis truncation break mark at bottom left
label(130, 792, '// y ≥ 0.02', 14, grey, 'rm')

def y_s(val):
    return 770 - (val - 0.02) * 3200

for a, b, r in pairs:
    col = '#b83a1d' if r['sub'] == 'sub-00067' else '#998c81'
    w = 3 if r['sub'] == 'sub-00067' else 2
    line(280, y_s(a), 848, y_s(b), col, w)
for a, b, r in pairs:
    dot(280, y_s(a), blue, 8 if r['sub'] == 'sub-00067' else 7)
    dot(848, y_s(b), red, 8 if r['sub'] == 'sub-00067' else 7)
    if r['sub'] == 'sub-00067':
        label(564, y_s((a + b) / 2) - 24, 'sub-00067: FD 0.143 mm · only 112/402 vols kept', 17, red, 'mm')

label(1055, 310, f'{sum(a < b for a, b, _ in pairs)} of {len(pairs)}', 64, red, serif=True)
label(1055, 376, 'recordings showed this pattern.', 24)
label(1055, 422, 'Paired Wilcoxon p = 0.002 (two-sided)', 19, grey)
label(1055, 452, 'Low-motion n = 9: 9/9, p = 0.0039', 18, grey)
line(1055, 496, 1520, 496)
label(1055, 545, 'Peak |r| summary', 28, serif=True)
label(1055, 594, 'Region', 17, grey)
label(1380, 594, 'Mean', 17, grey, 'rm')
label(1515, 594, 'Median', 17, grey, 'rm')
for i, (name, col) in enumerate([('Cortical proxy', blue), ('Fluid proxy', red)]):
    vals = [row[i] for row in pairs]
    label(1055, 642 + 52 * i, name, 24, col)
    label(1380, 642 + 52 * i, f'{mean(vals):.4f}', 24, col, 'rm')
    label(1515, 642 + 52 * i, f'{median(vals):.4f}', 24, col, 'rm')
label(1055, 748, 'High-motion outlier inflates mean |r|;', 16, grey)
label(1055, 773, 'median is robust to sub-00067.', 16, grey)
save('c233_card1_slopegraph')


# Figure 3: Lag curve with outside-head AIR negative control added!
lags = data('lag_curves')
chart(
    3,
    'Outside-head air dips at 0 s alongside cortical grey matter',
    'Mean |r| by lag (±1 SE on fluid/cortex, n = 10). Positive lags place MRI after EEG. No multiple-comparison correction across 9 lags.',
    'OpenNeuro ds005127   /   10 recordings   /   Air control from c233_sleep_lag_curves.csv   /   Truncated y-axis (0.03–0.08)',
)
label(84, 268, 'Mean |r|', 22, grey)
for i in range(3, 9):
    y = 730 - (i - 3) * 84
    line(152, y, 992, y)
    label(125, y, f'{i/100:.2f}', 20, grey, 'rm')
label(125, 756, '// y ≥ 0.03', 14, grey, 'rm')
for i, row in enumerate(lags):
    t = int(row['lag_sec'])
    label(182 + i * 98, 774, f'{t:+d} s' if t else '0 s', 19, grey, 'mm')

def y_l(val):
    return 730 - (val - 0.03) * 8400

# Draw outside-head air negative control (dashed) FIRST
prev = None
for i, row in enumerate(lags):
    x = 182 + i * 98
    y = y_l(float(row['air_mean_abs_r']))
    if prev:
        dashed_line(*prev, x, y, air_col, 2)
    dot(x, y, air_col, 5)
    prev = (x, y)

# Label the 0 s air dip explicitly
x0 = 182 + 4 * 98
y0_air = y_l(float(lags[4]['air_mean_abs_r']))
label(x0, y0_air + 32, 'air 0 s dip: 0.0411', 16, air_col, 'mm')

# Draw CSF and GM with ±1 SE error bars
for key, col, shift in [('csf', red, -6), ('gm', blue, 6)]:
    prev = None
    for i, row in enumerate(lags):
        x = 182 + i * 98 + shift
        y = y_l(float(row[key + '_mean_abs_r']))
        e = float(row[key + '_se_abs_r']) * 8400
        line(x, y - e, x, y + e, col, 2)
        if prev:
            line(*prev, x, y, col, 3)
        dot(x, y, col, 7)
        prev = (x, y)

# Legend
dot(1078, 286, red, 7); label(1104, 286, 'Fluid proxy (±1 SE)', 22, red)
dot(1078, 330, blue, 7); label(1104, 330, 'Cortical proxy (±1 SE)', 22, blue)
dashed_line(1062, 374, 1094, 374, air_col, 2); dot(1078, 374, air_col, 5)
label(1104, 374, 'Outside-head air (control)', 21, air_col)

line(1058, 418, 1520, 418)
label(1058, 472, '1 of 10', 54, red, serif=True)
label(1058, 528, 'had their fluid peak at +9 s.', 22)
label(1058, 586, 'Group mean |r|', 26, serif=True)
label(1058, 634, 'CSF +9 s / −3 s', 19, ink)
label(1515, 634, '0.0605 / 0.0603', 19, red, 'rm')
label(1058, 672, 'GM 0 s vs +6 s', 19, ink)
label(1515, 672, '0.0474 / 0.0534', 19, blue, 'rm')
label(1058, 710, 'Air 0 s vs +9 s', 19, ink)
label(1515, 710, '0.0411 / 0.0505', 19, air_col, 'rm')
label(1058, 758, 'The 0 s dip also appears outside', 16, grey)
label(1058, 782, 'the head — likely global/filtering.', 16, grey)
save('c233_card2_lag_wave')
print('Saved c233_card1_slopegraph and c233_card2_lag_wave')
