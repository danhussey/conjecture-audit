"""Redraw the two regional comparison figures from the exported tables with Pillow."""
import csv
from pathlib import Path
from statistics import mean
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
assets = root / 'assets'
ink, blue, red, grey, rule = '#1d1f24', '#385977', '#b83a1d', '#535964', '#d7d0c7'


def data(key):
    with (root / 'reproduce/data' / ('c233_sleep_' + key + '.csv')).open() as f:
        return list(csv.DictReader(f))


def label(x, y, s, size=22, color=ink, anchor='lm', serif=False):
    face = 'newsreader-regular' if serif else 'inter-variable'
    font = ImageFont.truetype(str(assets / 'fonts' / (face + '.ttf')), size * 2)
    draw.text((x * 2, y * 2), s, font=font, fill=color, anchor=anchor)


def line(x, y, xx, yy, color=rule, width=1):
    draw.line((x*2, y*2, xx*2, yy*2), fill=color, width=width*2)


def dot(x, y, color, radius=7):
    draw.ellipse(((x-radius)*2,(y-radius)*2,(x+radius)*2,(y+radius)*2), fill=color, outline='white', width=2)


def chart(num, title, caption):
    global canvas, draw
    canvas = Image.new('RGB', (3200,1800), '#faf8f4')
    draw = ImageDraw.Draw(canvas)
    label(60,54, f'CONJECTURE AUDIT    /    #233      +      FIGURE {num}', 17, grey)
    label(60,122,title,51,serif=True)
    label(60,179,caption,24,grey)
    line(60,220,1540,220)
    line(60,815,1540,815)
    label(60,855,'OpenNeuro ds005127    /    Ten recordings    /    Original analysis across sleep stages    /    Regions defined by image intensity and location',19,grey)


def save(name):
    canvas.save(assets / 'cards_hires' / (name+'.png'))
    canvas.resize((1600,900),Image.Resampling.LANCZOS).save(assets / 'cards' / (name+'.webp'),quality=93)


sleep = data('cohort')
pairs = [(float(r['env_phi_gm_peak_abs_r']),float(r['env_phi_csf_peak_abs_r'])) for r in sleep]
chart(2, 'Peak correlations were higher in the fluid region',
      'Each line joins one person’s two peak correlations. We selected each region’s strongest delay separately.')
label(280,277,'Cortical proxy',28,blue,'mm')
label(848,277,'Fluid proxy',28,red,'mm')
for i in range(2,17,2):
    y=770-i*28
    line(150,y,955,y)
    label(130,y,f'{i/100:.2f}',19,grey,'rm')
for a,b in pairs:
    line(280,770-2800*a,848,770-2800*b,'#998c81',2)
for a,b in pairs:
    dot(280,770-2800*a,blue)
    dot(848,770-2800*b,red)
label(1055,323,f'{sum(a<b for a,b in pairs)} of {len(pairs)}',66,red,serif=True)
label(1055,390,'recordings showed this pattern.',25)
label(1055,439,'Paired Wilcoxon p = 0.002',21,grey)
line(1055,501,1520,501)
label(1055,563,'Mean peak |r|',31,serif=True)
for i,(name,col) in enumerate([('Cortical proxy',blue),('Fluid proxy',red)]):
    label(1055,625+55*i,name,25,col)
    label(1515,625+55*i,f'{mean(row[i] for row in pairs):.4f}',28,col,'rm')
save('c233_card1_slopegraph')

lags = data('lag_curves')
chart(3,'The group peak masks different delays across individuals',
      'Mean absolute correlation by delay, with one standard error above and below. Positive times put MRI after the electrical signal.')
label(84,272,'Mean |r|',23,grey)
for i in range(3,9):
    y=730-(i-3)*81
    line(152,y,992,y)
    label(125,y,f'{i/100:.2f}',20,grey,'rm')
for i,row in enumerate(lags):
    t=int(row['lag_sec'])
    label(176+i*98,772,f'{t:+d} s' if t else '0 s',19,grey,'mm')
for key,col,shift in [('csf',red,-6),('gm',blue,6)]:
    prev=None
    for i,row in enumerate(lags):
        x=176+i*98+shift
        y=730-(float(row[key+'_mean_abs_r'])-.03)*8100
        e=float(row[key+'_se_abs_r'])*8100
        line(x,y-e,x,y+e,col)
        if prev: line(*prev,x,y,col,3)
        dot(x,y,col)
        prev=x,y
for i,(s,c) in enumerate([('Fluid proxy',red),('Cortical proxy',blue)]):
    dot(1085,295+i*48,c); label(1110,295+i*48,s,23,c)
label(1070,460,'1 of 10',57,red,serif=True)
label(1070,522,'had their fluid peak at +9 s.',25)
label(1070,613,'Group mean |r|',30,serif=True)
label(1070,671,'+9 s     0.06052',25)
label(1070,718,'−3 s     0.06026',25)
save('c233_card2_lag_wave')
