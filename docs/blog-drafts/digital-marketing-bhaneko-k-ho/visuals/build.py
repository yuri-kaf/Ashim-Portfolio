"""Builds the visuals for the digital marketing guide as HTML in the site's own
style (paper #eeedea, ink #0a0a0a, Inter Tight), screenshots each one and
writes WebP files into public/blog/<slug>/.

Run with the claude-blog venv python (it has patchright + Pillow):
  ~/.claude-blog-venv/bin/python build.py
"""
from pathlib import Path
from io import BytesIO
from PIL import Image
from patchright.sync_api import sync_playwright

HERE = Path(__file__).parent
OUT = Path('/home/ashim-kafle/portfolio/public/blog/digital-marketing-bhaneko-k-ho')
OUT.mkdir(parents=True, exist_ok=True)

BASE_CSS = """
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700&display=block');
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#0a0a0a;--paper:#eeedea;--white:#fff;--g1:#6b6b6b;--g2:#a3a3a3;--g3:#d9d8d4;--hair:rgba(10,10,10,.12)}
html,body{background:var(--paper);color:var(--ink);font-family:'Inter Tight',sans-serif;-webkit-font-smoothing:antialiased}
.frame{width:1600px;padding:88px 96px;position:relative;overflow:hidden}
.eyebrow{font-size:22px;font-weight:500;color:var(--g1);margin-bottom:18px}
h1{font-size:64px;line-height:1.02;font-weight:600;letter-spacing:-.03em}
h1 em{font-style:normal;color:var(--g1)}
.sub{font-size:24px;color:var(--g1);margin-top:18px;font-weight:400;max-width:1100px;line-height:1.4}
.src{position:absolute;left:96px;bottom:44px;font-size:18px;color:var(--g1)}
.mark{position:absolute;right:96px;bottom:44px;font-size:18px;color:var(--g1);font-weight:500}
"""


def page(body: str, css: str = '', height: int = 900) -> str:
    return f"""<!doctype html><html><head><meta charset=utf-8><style>{BASE_CSS}
.frame{{height:{height}px}}{css}</style></head><body><div class=frame>{body}</div></body></html>"""


MARK = '<div class=mark>ashimkafle.com.np</div>'

# ---------------------------------------------------------------- cover
cover = page(f"""
<div class=grid></div>
<div class=left>
  <div class=eyebrow>A complete guide for businesses in Nepal &middot; 2026</div>
  <h1 class=big>What is<br>digital<br>marketing?</h1>
  <p class=lede>Every channel, real Nepal data, costs in rupees, the local rules and a 90-day plan.</p>
</div>
<div class=orbit>
  <div class=core><span>Your<br>business</span></div>
  <div class="chip c1">Website</div>
  <div class="chip c2">Google search</div>
  <div class="chip c3">Facebook</div>
  <div class="chip c4">Messenger</div>
  <div class="chip c5">Instagram</div>
  <div class="chip c6">TikTok</div>
  <div class="chip c7">YouTube</div>
  <div class="chip c8">Reviews</div>
  <div class="chip c9">QR payments</div>
  <div class="chip c10">Email &amp; SMS</div>
  <svg class=lines viewBox="0 0 720 720"><g stroke="#0a0a0a" stroke-opacity=".18" stroke-width="1.5" fill=none>
  <circle cx=360 cy=360 r=170 /><circle cx=360 cy=360 r=300 stroke-dasharray="4 8"/></g></svg>
</div>
{MARK}
""", css="""
.grid{position:absolute;inset:0;background-image:radial-gradient(circle,#c9c8c3 1.2px,transparent 1.2px);background-size:32px 32px;opacity:.55}
.left{position:relative;z-index:2;width:760px;margin-top:40px}
.big{font-size:132px;line-height:.92;letter-spacing:-.045em;font-weight:600}
.lede{font-size:28px;line-height:1.4;color:var(--g1);margin-top:36px;max-width:620px}
.orbit{position:absolute;right:40px;top:90px;width:720px;height:720px;z-index:1}
.lines{position:absolute;inset:0;width:100%;height:100%}
.core{position:absolute;left:260px;top:260px;width:200px;height:200px;border-radius:50%;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-size:30px;font-weight:600;line-height:1.1;box-shadow:0 30px 60px rgba(0,0,0,.18)}
.chip{position:absolute;background:#fff;border:1px solid var(--hair);border-radius:999px;padding:14px 24px;font-size:24px;font-weight:500;box-shadow:0 10px 24px rgba(0,0,0,.06);white-space:nowrap}
.c1{left:330px;top:18px}.c2{left:520px;top:120px}.c3{left:590px;top:300px}.c4{left:540px;top:500px}.c5{left:350px;top:620px}
.c6{left:130px;top:560px}.c7{left:0px;top:390px}.c8{left:10px;top:200px}.c9{left:60px;top:84px}.c10{left:270px;top:180px;display:none}
""")

# ---------------------------------------------------------------- platform reach
rows = [('Facebook', 14.8, '+6.9%'), ('Messenger', 11.0, '+0.9%'), ('Instagram', 4.35, '+7.4%'),
        ('LinkedIn', 2.30, '+21.1%'), ('Reddit', 0.557, '+174%'), ('X (Twitter)', 0.342, '−18.9%')]
mx = 14.8
bars = ''.join(
    f"""<div class=row><div class=lab>{n}</div><div class=track><div class=bar style="width:{v / mx * 100:.2f}%"></div>
    <div class=val style="left:calc({v / mx * 100:.2f}% + 16px)">{(f'{v:g} million' if v >= 1 else f'{round(v * 1000)} thousand')}
    <span class="chg {'neg' if c.startswith('−') else ''}">{c}</span></div></div></div>"""
    for n, v, c in rows)
platform = page(f"""
<div class=eyebrow>Nepal, late 2025</div>
<h1>Who you can reach on each platform</h1>
<p class=sub>Advertising audience per platform, with the yearly change each one reported. Facebook's ad reach equals half the population (not unique people).</p>
<div class=chart>{bars}</div>
<div class=src>Source: DataReportal, Digital 2026: Nepal (Kepios). Ad reach is an audience estimate, not unique people.</div>{MARK}
""", css="""
.chart{margin-top:64px;display:flex;flex-direction:column;gap:26px}
.row{display:grid;grid-template-columns:230px 1fr;align-items:center}
.lab{font-size:28px;font-weight:500}
.track{position:relative;height:64px}
.bar{height:100%;background:var(--ink);border-radius:0 12px 12px 0;max-width:78%}
.row:not(:first-child) .bar{background:#3a3a3a}
.val{position:absolute;top:50%;transform:translateY(-50%);font-size:26px;font-weight:600;white-space:nowrap}
.row:first-child .val{left:calc(78% + 16px)!important}
.chg{font-weight:500;color:var(--g1);margin-left:10px;font-size:22px}
.chg.neg{color:#9a3b2f}
""", height=1000)
# Bars are scaled so the largest takes 78% of the track, leaving room for labels.
platform = platform.replace('max-width:78%', 'max-width:100%')
for n, v, c in rows:
    pct = v / mx * 78
    platform = platform.replace(f'width:{v / mx * 100:.2f}%', f'width:{pct:.2f}%').replace(
        f'left:calc({v / mx * 100:.2f}% + 16px)', f'left:calc({pct:.2f}% + 16px)')

# ---------------------------------------------------------------- key numbers
tiles = [('56%', 'of people in Nepal use the internet', '16.6 million users, October 2025', 'DataReportal'),
         ('50%', 'Facebook\u2019s ad reach, as a share of the population', '14.8 million; not unique people', 'DataReportal'),
         ('65%', 'of web traffic comes from mobile phones', 'Desktop 34%, tablet under 1%', 'StatCounter, Nov 2026'),
         ('97%', 'of searches in Nepal happen on Google', 'Bing about 2%', 'StatCounter, Nov 2026')]
tile_html = ''.join(
    f"""<div class=tile><div class=num>{a}</div><div class=what>{b}</div>
    <div class=meter><div style="width:{a}"></div></div><div class=note>{c}</div><div class=s>{d}</div></div>"""
    for a, b, c, d in tiles)
keynums = page(f"""
<div class=eyebrow>The four numbers to plan around (latest data, late 2025 to November 2026)</div>
<h1>Digital Nepal at a glance</h1>
<div class=tiles>{tile_html}</div>{MARK}
""", css="""
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:64px}
.tile{background:#fff;border:1px solid var(--hair);border-radius:28px;padding:40px 34px;height:470px;display:flex;flex-direction:column}
.num{font-size:120px;font-weight:600;letter-spacing:-.05em;line-height:1}
.what{font-size:28px;line-height:1.25;font-weight:500;margin-top:22px}
.meter{margin-top:auto;height:14px;background:var(--g3);border-radius:99px;overflow:hidden}
.meter div{height:100%;background:var(--ink);border-radius:99px}
.note{font-size:21px;color:var(--g1);margin-top:18px}
.s{font-size:18px;color:var(--g2);margin-top:6px}
""", height=820)

# ---------------------------------------------------------------- owned / rented / earned
def col(title, tag, desc, items, dark=False):
    li = ''.join(f'<li>{i}</li>' for i in items)
    return f"""<div class="col {'dark' if dark else ''}"><div class=tag>{tag}</div><h2>{title}</h2><p>{desc}</p><ul>{li}</ul></div>"""


ore = page(f"""
<div class=eyebrow>Who controls the channel?</div>
<h1>Owned, rented and earned</h1>
<div class=cols>
{col('Owned', 'Yours to keep', 'Nobody can switch it off or charge you to reach your own customers.', ['Website and domain', 'Customer phone and email list', 'Your articles and videos', 'Google Business Profile (hosted by Google)'], True)}
{col('Rented', 'Reach, on their rules', 'Huge reach, but the platform decides who sees your posts and can be blocked.', ['Facebook and Messenger', 'Instagram and TikTok', 'YouTube', 'Meta, Google and TikTok ads', 'Daraz and marketplaces'])}
{col('Earned', 'What others say', 'You cannot buy it directly. It comes from doing good work and making it easy to share.', ['Google reviews', 'Word of mouth', 'Press mentions', 'Creator and customer posts'])}
</div>
<div class=src>Simplified from Gini Dietrich's PESO model (paid, earned, shared, owned), Spin Sucks.</div>{MARK}
""", css="""
.cols{display:grid;grid-template-columns:1.1fr 1fr 1fr;gap:24px;margin-top:56px}
.col{background:#fff;border:1px solid var(--hair);border-radius:28px;padding:44px 40px;height:560px}
.col.dark{background:var(--ink);color:#fff}
.tag{display:inline-block;font-size:20px;font-weight:500;padding:8px 16px;border-radius:99px;background:var(--paper);color:var(--ink)}
.col.dark .tag{background:#2a2a2a;color:#fff}
.col h2{font-size:56px;font-weight:600;letter-spacing:-.03em;margin-top:26px}
.col p{font-size:23px;line-height:1.4;color:var(--g1);margin-top:14px}
.col.dark p{color:#b5b5b5}
.col ul{list-style:none;margin-top:30px;display:flex;flex-direction:column;gap:12px}
.col li{font-size:24px;font-weight:500;padding-left:30px;position:relative}
.col li::before{content:'';position:absolute;left:0;top:11px;width:12px;height:12px;border-radius:50%;background:currentColor;opacity:.85}
""", height=1000)

# ---------------------------------------------------------------- customer journey
steps = [('1', 'Discover', 'Sees you in a TikTok, Reel, ad or a friend’s share'),
         ('2', 'Check', 'Searches your name on Google, reads reviews, looks at your page or website'),
         ('3', 'Ask', 'Messages on Messenger, WhatsApp or Viber about price, size or delivery'),
         ('4', 'Buy', 'Pays by QR (Fonepay, eSewa, Khalti), bank transfer or cash on delivery'),
         ('5', 'Return', 'Comes back after a useful follow-up, and recommends you')]
journey_html = ''.join(
    f"""<div class=step><div class=n>{n}</div><div class=t>{t}</div><div class=d>{d}</div></div>{'<div class=arrow></div>' if n != '5' else ''}"""
    for n, t, d in steps)
journey = page(f"""
<div class=eyebrow>How people in Nepal actually buy online</div>
<h1>One sale, many channels</h1>
<p class=sub>A gap at any step loses the sale. Boosting helps step 1; it can't fix a slow reply at step 3.</p>
<div class=flow>{journey_html}</div>{MARK}
""", css="""
.flow{display:flex;align-items:stretch;margin-top:70px}
.step{flex:1;background:#fff;border:1px solid var(--hair);border-radius:26px;padding:34px 28px;min-height:400px}
.step:nth-child(1){background:var(--ink);color:#fff}
.step:nth-child(1) .d{color:#bdbdbd}
.n{width:56px;height:56px;border-radius:50%;border:1.5px solid currentColor;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:600}
.t{font-size:40px;font-weight:600;letter-spacing:-.02em;margin-top:30px}
.d{font-size:25px;line-height:1.38;color:#4a4a4a;margin-top:14px}
.arrow{width:44px;flex:none;position:relative}
.arrow::before{content:'';position:absolute;left:8px;right:8px;top:50%;height:2px;background:var(--ink)}
.arrow::after{content:'';position:absolute;right:6px;top:calc(50% - 7px);border:8px solid transparent;border-left:12px solid var(--ink)}
""", height=820)

# ---------------------------------------------------------------- timeline
events = [('Nov 2023', 'TikTok banned in Nepal', 'neg'),
          ('Aug 2024', 'Government lifts the TikTok ban (ISPs told to unblock in September)', 'pos'),
          ('Aug 2025', 'Revised procedure applies the 2% tax to Meta and Google ad payments', ''),
          ('Sep 2025', '26 platforms blocked, including Facebook, Instagram, WhatsApp and YouTube', 'neg'),
          ('8 Sep 2025', 'Ban lifted after protests in which 19 people were killed', 'pos'),
          ('Nov 2025', 'Nepal Rastra Bank tightens card limits for foreign payments', '')]
ev_html = ''.join(f"""<div class="ev {k}"><div class=dot></div><div class=when>{w}</div><div class=what>{t}</div></div>""" for w, t, k in events)
timeline = page(f"""
<div class=eyebrow>What changed, and why one channel is never enough</div>
<h1>Platform bans and ad rules in Nepal, 2023 to 2025</h1>
<div class=tl><div class=line></div>{ev_html}</div>
<div class=legend><span class="k neg"></span>Platform blocked <span class="k pos"></span>Restored <span class="k"></span>Tax or payment rule</div>
<div class=src>Sources: Kathmandu Post, Ekantipur, ShareSansar. The Sep 2025 ban was announced on 25 Aug; reports differ on when it took effect.</div>{MARK}
""", css="""
.tl{position:relative;display:grid;grid-template-columns:repeat(6,1fr);gap:22px;margin-top:90px}
.line{position:absolute;left:0;right:0;top:15px;height:2px;background:var(--ink);opacity:.25}
.ev{position:relative}
.dot{width:32px;height:32px;border-radius:50%;background:var(--paper);border:3px solid var(--ink)}
.ev.neg .dot{background:var(--ink)}
.ev.pos .dot{background:#fff;border-color:var(--g2)}
.when{font-size:32px;font-weight:600;margin-top:28px;letter-spacing:-.01em}
.what{font-size:25px;line-height:1.38;color:#4a4a4a;margin-top:12px}
.legend{position:absolute;left:96px;bottom:92px;font-size:20px;color:var(--g1);display:flex;align-items:center;gap:10px}
.k{display:inline-block;width:18px;height:18px;border-radius:50%;border:2.5px solid var(--ink);margin-left:18px}
.k.neg{background:var(--ink);margin-left:0}.k.pos{border-color:var(--g2);background:#fff}
""", height=860)

# ---------------------------------------------------------------- budget split
parts = [('Meta ads (Facebook, Instagram, Messenger)', 15000), ('Google Ads (search)', 15000),
         ('Content: photos, short videos, design', 10000), ('SEO and Google Business Profile', 6000), ('Tools and messaging', 4000)]
total = sum(v for _, v in parts)
shades = ['#0a0a0a', '#3d3d3d', '#6b6b6b', '#a3a3a3', '#cfcfcb']
seg = ''
acc = 0
import math
cx = cy = 260
r = 200
for (name, v), col_ in zip(parts, shades):
    a0 = acc / total * 2 * math.pi - math.pi / 2
    acc += v
    a1 = acc / total * 2 * math.pi - math.pi / 2
    large = 1 if a1 - a0 > math.pi else 0
    x0, y0 = cx + r * math.cos(a0), cy + r * math.sin(a0)
    x1, y1 = cx + r * math.cos(a1), cy + r * math.sin(a1)
    seg += f'<path d="M{x0:.1f},{y0:.1f} A{r},{r} 0 {large} 1 {x1:.1f},{y1:.1f}" stroke="{col_}" stroke-width="84" fill="none"/>'
legend = ''.join(
    f"""<div class=li><span class=sw style="background:{c}"></span><span class=nm>{n}</span><span class=amt>Rs {v:,}</span><span class=pc>{v / total * 100:.0f}%</span></div>"""
    for (n, v), c in zip(parts, shades))
budget = page(f"""
<div class=eyebrow>An example for a business doing its own marketing, not a rule</div>
<h1>Splitting Rs 50,000 a month</h1>
<p class=sub>For a local business that sells through chat. After 60 days, move money toward whatever brings real enquiries.</p>
<div class=wrap><svg width=520 height=520 viewBox="0 0 520 520">{seg}
<text x=260 y=250 text-anchor=middle font-size=30 fill="#6b6b6b" font-family="Inter Tight">per month</text>
<text x=260 y=300 text-anchor=middle font-size=56 font-weight=600 fill="#0a0a0a" font-family="Inter Tight">Rs 50,000</text></svg>
<div class=legend>{legend}</div></div>{MARK}
""", css="""
.wrap{display:flex;align-items:center;gap:90px;margin-top:40px}
.legend{flex:1;display:flex;flex-direction:column;gap:6px}
.li{display:grid;grid-template-columns:34px 1fr 160px 80px;align-items:center;padding:20px 0;border-bottom:1px solid var(--hair);font-size:26px}
.sw{width:22px;height:22px;border-radius:6px}
.nm{font-weight:500}.amt{font-weight:600;text-align:right}.pc{color:var(--g1);text-align:right}
""", height=1000)

# ---------------------------------------------------------------- 90-day plan
phases = [('Days 1 to 30', 'Build the foundations', ['Claim your Google Business Profile', 'Fix your Facebook and Instagram pages', 'One clear list of products and prices', 'Saved replies for common questions', 'Ask 10 customers for reviews']),
          ('Days 31 to 60', 'Start the conversation', ['Three planned posts a week', 'Short vertical videos', 'One small ad with one goal', 'Reply to messages within an hour']),
          ('Days 61 to 90', 'Measure and improve', ['Count enquiries by source', 'Keep what works, cut the rest', 'Message past customers', 'Plan the next quarter'])]
ph_html = ''.join(
    f"""<div class=ph><div class=bar><span>{w}</span></div><h2>{t}</h2><ul>{''.join(f'<li>{i}</li>' for i in items)}</ul></div>"""
    for w, t, items in phases)
plan = page(f"""
<div class=eyebrow>A plan for a small business</div>
<h1>Your first 90 days of digital marketing</h1>
<div class=phs>{ph_html}</div>{MARK}
""", css="""
.phs{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:64px}
.ph{background:#fff;border:1px solid var(--hair);border-radius:28px;padding:0 0 40px;overflow:hidden;height:600px}
.ph .bar{background:var(--ink);color:#fff;padding:22px 36px;font-size:24px;font-weight:600}
.ph:nth-child(2) .bar{background:#3d3d3d}.ph:nth-child(3) .bar{background:#6b6b6b}
.ph h2{font-size:42px;font-weight:600;letter-spacing:-.02em;padding:34px 36px 0}
.ph ul{list-style:none;padding:24px 36px 0;display:flex;flex-direction:column;gap:16px}
.ph li{font-size:24px;line-height:1.3;padding-left:38px;position:relative}
.ph li::before{content:'';position:absolute;left:0;top:3px;width:22px;height:22px;border:2px solid var(--ink);border-radius:6px}
""", height=1000)

VISUALS = {
    'cover': (cover, 900),
    'platform-reach': (platform, 1000),
    'key-numbers': (keynums, 820),
    'owned-rented-earned': (ore, 1000),
    'customer-journey': (journey, 820),
    'nepal-timeline': (timeline, 860),
    'budget-split': (budget, 1000),
    '90-day-plan': (plan, 1000),
}

OG_SCALE = 1200 / 1600

with sync_playwright() as p:
    browser = p.chromium.launch()
    for name, (html, h) in VISUALS.items():
        (HERE / f'{name}.html').write_text(html, encoding='utf-8')
        pg = browser.new_page(viewport={'width': 1600, 'height': h}, device_scale_factor=1)
        pg.goto((HERE / f'{name}.html').as_uri())
        pg.wait_for_load_state('networkidle')
        pg.evaluate('document.fonts.ready')
        png = pg.screenshot(clip={'x': 0, 'y': 0, 'width': 1600, 'height': h})
        img = Image.open(BytesIO(png)).convert('RGB')
        img.save(OUT / f'{name}.webp', 'WEBP', quality=88, method=6)
        img.save(HERE / f'{name}.png')
        print(name, img.size, (OUT / f'{name}.webp').stat().st_size // 1024, 'KB')
        pg.close()
    # 1200x630 social card: the cover rendered at 1600x840, then scaled.
    og = cover.replace('.frame{height:900px}', '.frame{height:840px}').replace('margin-top:40px}', 'margin-top:10px}').replace('top:90px;width:720px;height:720px', 'top:60px;width:720px;height:720px')
    (HERE / 'og.html').write_text(og, encoding='utf-8')
    pg = browser.new_page(viewport={'width': 1600, 'height': 840}, device_scale_factor=1)
    pg.goto((HERE / 'og.html').as_uri()); pg.wait_for_load_state('networkidle'); pg.evaluate('document.fonts.ready')
    img = Image.open(BytesIO(pg.screenshot(clip={'x': 0, 'y': 0, 'width': 1600, 'height': 840}))).convert('RGB').resize((1200, 630), Image.LANCZOS)
    img.save(OUT / 'og.webp', 'WEBP', quality=88, method=6); img.save(HERE / 'og.png'); print('og', img.size)
    browser.close()
