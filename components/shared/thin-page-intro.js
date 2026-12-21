// Renders a long-form intro. The copy in /app/lib/content/thin-page-copy.js
// is written as one long paragraph per page. A wall of text taller than a
// phone screen leaves no place for a Collaborator in that screen (Brandi Jo,
// Dec 21, 2026: a Collaborator in every fold), so text over about 700
// characters breaks into paragraphs at sentence ends. Words are unchanged.

function paragraphs(text, size = 650) {
  if (typeof text !== 'string' || text.length <= size + 150) return [text];
  const sentences = text.match(/[^.!?]+[.!?]+["\u201d\u2019)]*\s*|[^.!?]+$/g) || [text];
  const out = [];
  let cur = '';
  for (const s of sentences) {
    if (cur && cur.length + s.length > size) { out.push(cur.trim()); cur = ''; }
    cur += s;
  }
  if (cur.trim()) {
    if (out.length && cur.trim().length < 200) out[out.length - 1] += ` ${cur.trim()}`;
    else out.push(cur.trim());
  }
  return out;
}

export default function ThinPageIntro({ children }) {
  const parts = paragraphs(children);
  return (
    <section className="container py-14 lg:py-20">
      <div className="max-w-3xl space-y-6">
        {parts.map((t, i) => (
          <p key={i} className="text-foreground/85 text-base md:text-lg leading-[1.85]">
            {t}
          </p>
        ))}
      </div>
    </section>
  );
}
