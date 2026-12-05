// Dynamic market-report PDF generator, behind the lead form. The report page
// (/market-reports/:zip) posts to /api/leads/gate, which returns
// /api/market-report-pdf/:zip?lead=<id>. The PDF is served only for a lead
// saved for this report in the last 30 days; anything else goes back to the
// report page and its form. Old /downloads/...pdf links redirect there too.
//
// The PDF is generated on demand from the same summary data that appears
// on /market-reports/:zip. No fabricated numbers, ranges only. This
// unblocks the "Blocked by robots.txt" -> "Not found (404)" transition
// that Search Console was heading toward.

import PDFDocument from 'pdfkit';
import { MARKET_REPORT_COPY } from '@/lib/content/thin-page-copy';
import { leadCollection } from '@/lib/mongodb';

const DOWNLOAD_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const REPORT_DATA = {
  '92253': {
    quarter: 'Q3 2026',
    summary: [
      { m: 'Median range',     v: '$1.45M – $1.62M', n: 'Single-family, all communities' },
      { m: 'Inventory months', v: '4.1 – 5.3',        n: 'Q3 seasonal soft' },
      { m: 'YoY direction',    v: 'Flat to +2%',      n: 'Median holding' },
    ],
    narrative: [
      "Q3 is the off season in La Quinta's golf communities. Most of them are second-home markets, so buyer activity and new listings follow the winter season, and summer quarters are usually the quietest of the year. That is why this report compares year over year rather than quarter over quarter.",
    ],
    outlook:
      "Activity in La Quinta's golf communities usually builds as seasonal residents return in the fall. Compare Q4 with Q4 of last year, not with Q3, and ask a California-licensed realtor for current comparables in the community you are considering.",
    disclaimer:
      "Ranges are estimates for general information, not an appraisal. Verify with a licensed California real estate professional before you buy or sell.",
  },
};

function buildPdf(zip, data, copy) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'LETTER',
      margins: { top: 60, bottom: 60, left: 60, right: 60 },
      info: {
        Title: `La Quinta ${zip} Market Report, ${data.quarter}`,
        Author: 'La Quinta Golf Lifestyle',
        Subject: `La Quinta ${zip} quarterly market report`,
        Keywords: `La Quinta, ${zip}, market report, ${data.quarter}, Coachella Valley real estate`,
      },
    });
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // Palette
    const PALM = '#0f2a3a';
    const TERRACOTTA = '#c47a5a';
    const MUTED = '#6b6b6b';

    // Cover header
    doc
      .fillColor(TERRACOTTA)
      .fontSize(9)
      .font('Helvetica-Bold')
      .text(`ZIP ${zip} · ${data.quarter.toUpperCase()}`.toUpperCase(), { characterSpacing: 2 });

    doc.moveDown(0.6);
    doc
      .fillColor(PALM)
      .font('Times-Roman')
      .fontSize(28)
      .text(`La Quinta · ${zip} Market Report`, { lineGap: 4 });

    doc.moveDown(0.6);
    doc
      .fillColor(MUTED)
      .font('Helvetica')
      .fontSize(11)
      .text(copy?.metaDescription || 'Editorial quarterly market view for the 92253 ZIP.', {
        lineGap: 2,
      });

    doc.moveDown(1.2);
    doc.strokeColor(TERRACOTTA).lineWidth(1).moveTo(60, doc.y).lineTo(552, doc.y).stroke();
    doc.moveDown(1.2);

    // Summary grid
    doc.fillColor(PALM).font('Helvetica-Bold').fontSize(10).text('AT A GLANCE', { characterSpacing: 2 });
    doc.moveDown(0.4);
    data.summary.forEach((s) => {
      doc
        .font('Helvetica-Bold')
        .fillColor(MUTED)
        .fontSize(9)
        .text(s.m.toUpperCase(), { characterSpacing: 1.5 });
      doc.font('Times-Roman').fillColor(PALM).fontSize(16).text(s.v);
      doc.font('Helvetica-Oblique').fillColor(MUTED).fontSize(9).text(s.n);
      doc.moveDown(0.6);
    });

    doc.moveDown(0.6);

    // Narrative
    doc.font('Helvetica-Bold').fillColor(PALM).fontSize(14).text('What this quarter looked like');
    doc.moveDown(0.3);
    data.narrative.forEach((p) => {
      doc.font('Times-Roman').fillColor('#333').fontSize(11).text(p, { align: 'left', lineGap: 3 });
      doc.moveDown(0.6);
    });

    // Outlook
    doc.moveDown(0.4);
    doc.font('Helvetica-Bold').fillColor(PALM).fontSize(14).text('What to watch in Q4');
    doc.moveDown(0.3);
    doc.font('Times-Roman').fillColor('#333').fontSize(11).text(data.outlook, { lineGap: 3 });

    // Footer disclaimer
    doc.moveDown(1.2);
    doc.strokeColor('#d9d9d9').lineWidth(0.5).moveTo(60, doc.y).lineTo(552, doc.y).stroke();
    doc.moveDown(0.4);
    doc
      .font('Helvetica-Oblique')
      .fillColor(MUTED)
      .fontSize(9)
      .text(data.disclaimer, { align: 'left', lineGap: 2 });

    doc.moveDown(0.6);
    doc
      .font('Helvetica')
      .fillColor(MUTED)
      .fontSize(8)
      .text(
        'La Quinta Golf Lifestyle · 7671 Enterprises, LLC DBA Golf Lifestyle Network · laquintagolflifestyle.com',
        { align: 'center' }
      );

    doc.end();
  });
}

export async function GET(request, { params }) {
  const zip = params?.zip;
  const data = REPORT_DATA[zip];
  const copy = MARKET_REPORT_COPY[zip];
  if (!data) {
    return new Response('Market report not found', { status: 404 });
  }
  const back = Response.redirect(new URL(`/market-reports/${zip}`, request.url), 302);
  const leadId = (new URL(request.url).searchParams.get('lead') || '').trim().slice(0, 100);
  if (!leadId) return back;
  try {
    const since = new Date(Date.now() - DOWNLOAD_WINDOW_MS).toISOString();
    const lead = await (await leadCollection()).findOne({
      id: leadId,
      type: 'gated-asset',
      'payload.assetSlug': `market-report:${zip}-q3-2026`,
      createdAt: { $gte: since },
    });
    if (!lead) return back;
  } catch {
    return new Response('Database error', { status: 500 });
  }
  try {
    const pdf = await buildPdf(zip, data, copy);
    return new Response(pdf, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="la-quinta-market-report-${zip}-q3-2026.pdf"`,
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  } catch (err) {
    console.error('[market-report-pdf] generation failed', err);
    return new Response('PDF generation failed', { status: 500 });
  }
}
