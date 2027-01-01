import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import sizes from '@site/data/front.json';
import plugins from '@site/data/plugins.json';
import './front.css';

const SOURCE = 'https://github.com/lovelacecreativeco/open-cinecheck';
const size = (f: string) => (sizes as unknown as Record<string, [number, number]>)[f];

/** One of the README's pictures: light or dark by the reader's theme, and the phone one on a phone. */
function Art({name, alt, first}: {name: string; alt: string; first?: boolean}) {
  const one = (dark: string) => {
    const [pw, ph] = size(`${name}-phone${dark}`), [w, h] = size(name + dark);
    return (
      <picture className={dark ? 'only-dark' : 'only-light'}>
        <source media="(max-width: 600px)" srcSet={`/img/front/${name}-phone${dark}.webp`} width={pw} height={ph} />
        <img src={`/img/front/${name}${dark}.webp`} width={w} height={h} alt={alt} loading={first && !dark ? 'eager' : 'lazy'} decoding="async" />
      </picture>
    );
  };
  return <>{one('')}{one('-dark')}</>;
}

type Part = {art: string; title: string; text: string; alt: string; links: [string, string][]; wide?: boolean; flip?: boolean};

const PARTS: Part[] = [
  {art: 'gear', title: 'See what is free before you promise it', alt: 'A camera’s own page: its photo, its day rate, and how many are free on each of the next fourteen days',
    text: 'Every model knows how many you have, how many are out and how many are spoken for, day by day. Ask for more than that and you are told what would work instead.',
    links: [['Your gear', '/docs/catalog/overview'], ['Booking ahead', '/docs/counter/booking']]},
  {art: 'bookings', title: 'Every booking on one list', wide: true, alt: 'The list of rentals: customer, company in its own color, pickup, return, status, what it comes to and what is still owed',
    text: 'Filter it, sort it, pick your columns. Each company, category and status has a color of its own, so you can find a row without reading all of them.',
    links: [['How the lists work', '/docs/counter/who-has-what']]},
  {art: 'shop', title: 'Let customers book it themselves', alt: 'The online shop: gear with photos, a price a day and how many are free for the dates chosen',
    text: 'Your own shop, under your own name. Customers pick their dates, see what is really free, and book. They can pay with Stripe or PayPal.',
    links: [['The shop', '/docs/plugins/storefront'], ['Customer accounts', '/docs/plugins/portal']]},
  {art: 'papers', flip: true, title: 'Papers that look like you mean it', alt: 'An invoice, a pull list and a checkout list, with the program’s logo on each',
    text: 'Invoices, quotes, contracts, pull lists and agreements, as PDFs with your logo on them. Then see what each booking really earned.',
    links: [['Prices and invoices', '/docs/plugins/pricing'], ['Lists to print', '/docs/counter/lists']]},
  {art: 'school', title: 'Built for a school, too', wide: true, alt: 'A student’s checkout. On a phone the scan is refused in red because the student has not had the training',
    text: 'A camera only goes to a student who had the training and signed for it. Class lists come from the school’s system, productions get approved first, and gear is due back before the term ends.',
    links: [['Class rosters', '/docs/plugins/rosters'], ['Training', '/docs/plugins/certifications'], ['Agreements', '/docs/plugins/checkout-agreement']]},
  {art: 'labels', title: 'Design a label. Print it. Stick it on.', alt: 'The label designer: a label with a QR code, a name and a serial number, and ready-made looks beside it',
    text: 'Drag the pieces where you want them. Sheets from any office printer, or rolls for a label printer. Rather tap than scan? NFC and RFID tags work as well.',
    links: [['Label design', '/docs/catalog/label-design'], ['Tags', '/docs/plugins/tags']]},
  {art: 'workflows', flip: true, title: 'Let it chase people for you', alt: 'A workflow drawn as steps: when gear is dropped off and nobody scanned it in, ask again every two hours',
    text: 'When something happens, do something about it. Draw the steps, try them on a real booking, then publish. No code.',
    links: [['Workflows', '/docs/plugins/workflows']]},
  {art: 'reports', title: 'Numbers you can act on', wide: true, alt: 'A dashboard: rentals picked up, pieces out, income and a chart of the last 30 days',
    text: 'What earns, what sits on the shelf, what is always late. Build your own dashboard, set goals, and get told when a figure goes wrong.',
    links: [['Reports and dashboards', '/docs/plugins/dashboards']]},
  {art: 'crew', title: 'Put the right people on the job', alt: 'The crew plan: who is on which job each day, and the jobs that still need somebody',
    text: 'See who is free, ask them, and get a yes or a no back. What they cost goes straight into what the job earns.',
    links: [['Crew on jobs', '/docs/plugins/crew']]},
  {art: 'deals', flip: true, title: 'Follow the work before it is a booking', alt: 'The deal board: new, talking, quote sent and won, with what each is worth',
    text: 'Every company and deal in one place, with your own mailbox beside it. When the answer is yes, the quote becomes a rental.',
    links: [['Companies and deals', '/docs/plugins/crm'], ['Mailboxes', '/docs/plugins/mailbox']]},
];

const PROMISES: [string, string][] = [
  ['Yours', 'It runs on your computer or server, and the data is one file you can copy.'],
  ['Free', 'Every feature, for as many people as you like. There is no paid version.'],
  ['Ready the day you install it', 'Bring your gear in from a spreadsheet, print the labels, start scanning.'],
  ['Made to be changed', 'Your logo, your colors, your words. Then plugins, workflows and an API.'],
];

export default function Front() {
  return (
    <Layout title="Equipment checkout for rental houses and school gear rooms" description="Know where every piece of gear is. Free, open-source equipment checkout for rental houses and school gear rooms, on your own server, with no fee per user.">
      <main className="front">
        <header className="front-top">
          <h1>Know where every piece of gear is.</h1>
          <p>Equipment checkout for rental houses and school gear rooms. Free, on your own server, with no fee per user.</p>
          <div className="front-go">
            <Link className="go" to="/docs/start/try-it">Try it with sample gear</Link>
            <Link className="go quiet" to="/docs">Read the docs</Link>
            <Link className="plain" href={SOURCE}>Source on GitHub</Link>
          </div>
        </header>
        <Art name="hero" first alt="The list of who has what, and in front of it a phone that has just scanned a camera out" />
        <section className="front-job">
          <h2>Scan it out. See who has it. Scan it back.</h2>
          <p>That is the whole job, and it takes one scan each way. Use a USB scanner, your phone’s camera, or type the six characters on the label.</p>
          <dl>{PROMISES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </section>
        {PARTS.map((p) => (
          <section key={p.art} className={p.wide ? 'part wide' : p.flip ? 'part flip' : 'part'}>
            <div className="words">
              <h2>{p.title}</h2>
              <p>{p.text}</p>
              <p className="more">{p.links.map(([t, to]) => <Link key={to} to={to}>{t}</Link>)}</p>
            </div>
            <div className="art"><Art name={p.art} alt={p.alt} /></div>
          </section>
        ))}
        <section className="front-end">
          <div>
            <h2>Turn on what you need</h2>
            <p>The counter, your gear and your labels are always there. Everything else is one of {plugins.length} plugins, all in the box. What you leave off stays out of the way.</p>
            <p className="more"><Link to="/docs/plugins">See every plugin</Link><Link to="/docs/developers/write-a-plugin">Write your own</Link></p>
          </div>
          <div>
            <h2>Try it in five minutes</h2>
            <pre tabIndex={0}><code>{`git clone ${SOURCE}.git\ncd open-cinecheck\nnpm install --ignore-scripts\nnpm run dev`}</code></pre>
            <p>You need Node 22.18 or later. Open <code>http://localhost:5173/admin</code>, answer five questions, and tick the box for sample gear.</p>
            <p className="more"><Link to="/docs/start/try-it">Step by step</Link><Link to="/docs/hosting/install">Put it on a server</Link></p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
