# Builds private/downloads/tradition-tour-checklist.pdf (Dec 19, 2026).
#   python3 scripts/build-tradition-tour-checklist.py
# The 8 questions match "Your pre-tour checklist" in
# content/blog/tradition-country-club-la-quinta.mdx. Keep them in step.
from pathlib import Path
from reportlab.lib.pagesizes import letter
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas

NAVY, BRONZE, INK, MUTED = HexColor('#062840'), HexColor('#BA9273'), HexColor('#1d2a33'), HexColor('#5b6770')
OUT = Path(__file__).resolve().parent.parent / 'private' / 'downloads' / 'tradition-tour-checklist.pdf'

QUESTIONS = [
    'What is the current initiation fee and annual dues for the category I want?',
    'Is any part of the initiation refundable on resignation, and how does the equity work?',
    'Is golf membership still capped at 210, and is there a waitlist?',
    'Which membership categories exist today, and what does each include?',
    'Are there food minimums, capital assessments or other annual charges?',
    'How does a member sponsor guests, and what does a guest round cost?',
    'Does buying a home come with a path to membership, or is membership separate?',
    'What is the HOA fee on the specific home I am considering?',
]

def wrap(c, text, font, size, width):
    words, lines, line = text.split(), [], ''
    for w in words:
        test = (line + ' ' + w).strip()
        if c.stringWidth(test, font, size) <= width:
            line = test
        else:
            lines.append(line); line = w
    if line: lines.append(line)
    return lines

def build():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    W, H = letter
    c = canvas.Canvas(str(OUT), pagesize=letter)
    c.setTitle('Tradition Golf Club Tour Checklist')
    c.setAuthor('La Quinta Golf Lifestyle')

    c.setFillColor(NAVY); c.rect(0, H - 120, W, 120, fill=1, stroke=0)
    c.setFillColor(BRONZE); c.setFont('Helvetica-Bold', 9)
    c.drawString(54, H - 44, 'LA QUINTA GOLF LIFESTYLE  |  TOUR CHECKLIST')
    c.setFillColor(HexColor('#ffffff')); c.setFont('Times-Bold', 26)
    c.drawString(54, H - 80, 'Tradition Golf Club, La Quinta')
    c.setFont('Helvetica', 11); c.setFillColor(HexColor('#cdd6dd'))
    c.drawString(54, H - 102, 'Eight questions to ask the club and your agent. Get every answer in writing.')

    y = H - 160
    for i, q in enumerate(QUESTIONS, 1):
        c.setStrokeColor(BRONZE); c.setLineWidth(1.2); c.rect(54, y - 2, 11, 11, fill=0, stroke=1)
        c.setFillColor(NAVY); c.setFont('Helvetica-Bold', 11)
        lines = wrap(c, f'{i}. {q}', 'Helvetica-Bold', 11, W - 54 - 76)
        for j, ln in enumerate(lines):
            c.drawString(76, y - j * 14, ln)
        y -= 14 * len(lines) + 8
        c.setStrokeColor(HexColor('#d8d2c8')); c.setLineWidth(0.6)
        for _ in range(2):
            c.line(76, y, W - 54, y); y -= 18
        y -= 6

    c.setFillColor(MUTED); c.setFont('Helvetica', 8.5)
    note = ('Third-party estimates for initiation and dues differ, and the club publishes no fee schedule. '
            'Check with the club for current details and verify every figure with a licensed California '
            'real estate professional before you write an offer. La Quinta Golf Lifestyle is published by '
            '7671 Enterprises, LLC DBA Golf Lifestyle Network. We are not a real estate brokerage.')
    yy = 76
    for ln in wrap(c, note, 'Helvetica', 8.5, W - 108):
        c.drawString(54, yy, ln); yy -= 11
    c.setFillColor(NAVY); c.setFont('Helvetica-Bold', 9)
    c.drawString(54, 30, 'laquintagolflifestyle.com')
    c.save()

if __name__ == '__main__':
    build()
    print(OUT)
