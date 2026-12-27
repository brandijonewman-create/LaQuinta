import SubjectCalendar from '@/components/calendar/SubjectCalendar';
import calendar from '@/content/calendar.json';
import { site } from '@/lib/site-config';
import { breadcrumbSchema, JsonLd } from '@/lib/json-ld';

const title = 'The Luxury Life, Day by Day';
const description = 'The La Quinta Golf Lifestyle calendar: a new subject every day on living well in La Quinta, from homes and money to wellness, cars, art and taste.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/calendar' },
  openGraph: { type: 'website', siteName: site.name, title, description, url: `${site.url}/calendar`, images: [{ url: `${site.url}/og-image`, width: 1200, height: 630, alt: site.name }] },
};

export default function CalendarPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Calendar', url: '/calendar' }])} />
      {/* Clears the fixed header, like every La Quinta hero. */}
      <div className="bg-palm pt-16 lg:pt-20">
        <SubjectCalendar market="la-quinta" place={calendar.place} theme={calendar.theme} entries={calendar.entries} />
      </div>
    </>
  );
}
