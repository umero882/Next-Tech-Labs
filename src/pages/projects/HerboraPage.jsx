import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  FlaskConical,
  Globe,
  HeartPulse,
  Image,
  KeyRound,
  Library,
  Scale,
  ScanEye,
  ShieldCheck,
  Siren,
  Sparkles,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { StatusDot } from '@/components/ui/StatusDot';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { useSeo } from '@/hooks/useSeo';
import { herboraApp, herboraSeo } from '@/lib/routeSeo';
import { fadeUp, stagger } from '@/lib/motion';

const ASSET = (n) => `/projects/herbora/${n}`;

/** The app's own site — the URLs both store listings point at. */
const SITE = 'https://herbora.tech';

/**
 * Store badges, fed from `data/projects.js` so the page cannot drift from the card.
 * Google Play has no URL yet, so that slot renders the grayscale "Coming soon" state.
 */
function HerboraBadges(props) {
  const { appStore, playStore } = herboraApp()?.links ?? {};
  return <StoreBadges appName="Herbora" appStore={appStore} playStore={playStore} {...props} />;
}

const features = [
  {
    icon: Camera,
    title: 'Identify from a photo',
    body: 'Photograph a leaf, a flower or the whole plant. The result shows the confidence behind it and the closest alternatives it was weighed against, and every scan stays in the library with its photo.',
  },
  {
    icon: Globe,
    title: 'Five traditions, side by side',
    body: 'Ayurveda, Chinese Medicine, Islamic Medicine, African Herbal and European Folk herbalism. Each plant carries its botany, the parts used, the preparations, and how each tradition describes it — including where they disagree.',
  },
  {
    icon: FlaskConical,
    title: 'An evidence grade on every use',
    body: 'Strong, moderate, limited, or traditional use only. The Research Explorer filters plants by that grade and lists the references behind each entry, from clinical trials and systematic reviews to ethnobotanical records.',
  },
  {
    icon: ShieldCheck,
    title: 'Screened against the person',
    body: 'Tell it your pregnancy status, conditions and medications, and it filters what it shows you. Plants known to interact with prescribed medicine are flagged; hypertension, diabetes and kidney conditions are screened.',
  },
  {
    icon: HeartPulse,
    title: 'A wellness journal, not a diagnosis',
    body: 'Log how you feel and get educational remedy ideas back. Steps, sleep and water read from Apple Health, and the water you log is written back to it, so the daily picture stays in one place.',
  },
  {
    icon: Library,
    title: 'A library that works offline',
    body: 'Save plants, remedies and scans, write notes on any of them, and group them into collections — a foraging list, a study set, a garden plan. Regional plant packs download for use without a signal.',
  },
];

/** The showcase band — one tile per surface the deep dives below do not cover. */
const screens = [
  { src: ASSET('scan.jpg'), cap: 'SCAN', alt: 'Herbora camera screen identifying a plant' },
  { src: ASSET('progress.jpg'), cap: 'PROGRESS', alt: 'Progress screen with total logs, streak and most logged symptoms' },
  { src: ASSET('library.jpg'), cap: 'MY LIBRARY', alt: 'Library with saved plants, evidence grades and recent scans' },
];

const deepDives = [
  {
    label: '01 / IDENTIFY',
    eyebrow: 'A reviewer that cannot answer',
    title: 'The model that checks the result is not allowed to give one.',
    body:
      'Plant.id makes the identification; if it is down or out of credits, Pl@ntNet takes the request instead. When the top match comes back under 55% confidence, a Claude vision pass looks at the photo and picks from Plant.id\'s own candidates. It is never asked what the plant is. A specialist classifier beats a general model at species identification, and in an app that then shows medicinal uses, a confidently invented species is the failure that matters. An unsure result is shown as a match to confirm, not an answer.',
    shot: ASSET('identification.jpg'),
    alt: 'Low-confidence identification asking the user to confirm the match',
  },
  {
    label: '02 / WELLNESS',
    eyebrow: 'Where the app stops',
    title: 'Remedy ideas, until a symptom needs a clinician.',
    body:
      'The journal returns educational traditional remedies for everyday complaints, screened against the health profile first. Symptoms that need real medical attention never get a remedy back — they return "seek medical care", and the educational-only line stays pinned to the top of the tab.',
    shot: ASSET('wellness.jpg'),
    alt: 'Wellness tab with symptom logging, journal, progress tracking and reminders',
  },
];

const integrity = [
  'Every traditional use carries an evidence grade: strong, moderate, limited, or traditional only',
  'References are titles, publishers, years and links — no abstract text is reproduced',
  'The identification reviewer chooses among Plant.id\'s candidates and never names a plant itself',
  'Under 55% confidence the result is a suggestion to confirm, not an answer',
  'Red-flag symptoms return "seek medical care", never a remedy',
  'Guidance is screened against pregnancy, conditions and medications from the health profile',
  'All 258 plant photographs are freely licensed, mirrored and credited — a non-commercial licence fails the build',
  'Listed under Education on both stores, never Medical — there is no diagnosis or measurement function',
];

const free = [
  '5 plant identifications a month with a free account',
  '2 a month without one',
  'The full plant and tradition browser',
  'Your personal library, notes and collections',
  'The wellness journal',
  'No ads, on either tier',
];

const plans = [
  { k: 'Premium monthly', v: '$4.99 a month' },
  { k: 'Premium annual', v: '$39.99 a year — about $3.33 a month' },
  { k: 'What it adds', v: 'Unlimited identifications, offline plant packs, the full evidence library, advanced wellness tracking, expert-reviewed content' },
];

const stack = [
  'Expo SDK 56',
  'React Native 0.85',
  'TypeScript',
  'Expo Router',
  'Firebase Auth',
  'Hasura GraphQL',
  'PostgreSQL',
  'Apollo Client',
  'Plant.id',
  'Pl@ntNet',
  'Claude API',
  'RevenueCat',
  'HealthKit',
  'Sentry',
];

export default function HerboraPage() {
  useSeo(herboraSeo());

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(at 16% 0%, rgba(39,196,90,0.16) 0%, transparent 55%),
              radial-gradient(at 84% 100%, rgba(127,77,243,0.16) 0%, transparent 50%),
              linear-gradient(180deg, #0D1117 0%, #0D1117 100%)
            `,
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <Container className="relative pt-12 md:pt-20 pb-12 md:pb-16">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 label-mono text-text-muted hover:text-accent transition-colors"
            >
              <ArrowLeft size={14} strokeWidth={1.75} /> All projects
            </Link>
            <HerboraBadges />
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Headline column */}
            <motion.div variants={stagger} initial="hidden" animate="show" className="lg:col-span-7">
              <motion.div variants={fadeUp} className="flex items-center gap-3 flex-wrap">
                <span className="label-mono px-2.5 py-1 rounded-md bg-bg-secondary border border-border text-text-secondary tabular">
                  P-22
                </span>
                <StatusDot
                  status="live"
                  className="px-2.5 py-1 rounded-md bg-bg-secondary border border-border"
                />
                <Badge variant="success">Live on the App Store · Android soon</Badge>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-7">
                <span className="label-mono text-text-muted">
                  HERBORA — TRADITIONAL PLANT MEDICINE
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-text-primary leading-[1.05] tracking-tight"
              >
                Five traditions, one plant,
                <br />
                <span className="text-text-muted">and the evidence for each claim.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-7 text-text-secondary text-lg md:text-xl leading-relaxed max-w-2xl"
              >
                An iOS app for studying traditional plant medicine. Photograph a plant and Herbora
                identifies it, shows how five healing traditions have used it, and grades every use
                against modern research. Built for curiosity and study —{' '}
                <span className="text-text-primary">never for self-diagnosis</span>.
              </motion.p>

              <motion.div id="get-the-app" variants={fadeUp} className="mt-10 scroll-mt-24">
                <HerboraBadges size="lg" />
              </motion.div>

              <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/contact">
                  <Button size="lg">
                    Build something like this <ArrowRight size={14} strokeWidth={2} />
                  </Button>
                </Link>
                <a href="#features">
                  <Button variant="outline" size="lg">
                    See what&apos;s inside
                  </Button>
                </a>
              </motion.div>

              <motion.dl variants={fadeUp} className="mt-12 grid grid-cols-3 gap-x-6 gap-y-2 max-w-lg">
                <Stat k="Traditions" v="5" />
                <Stat k="Plants" v="220+" />
                <Stat k="Remedies" v="98" />
              </motion.dl>
            </motion.div>

            {/* Hero image column */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto w-full max-w-sm">
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 blur-3xl opacity-60"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 40%, rgba(39,196,90,0.4) 0%, transparent 65%)',
                  }}
                />
                <PhoneFrame
                  src={ASSET('explore.jpg')}
                  alt="Herbora Explore tab with Plant of the Day and trending plants"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ───────────── SHOWCASE ───────────── */}
      <section className="border-b border-border bg-bg-primary">
        <Container className="py-16 md:py-24">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <SectionLabel number="·" label="THE APP" />
              <h2 className="mt-4 font-display text-3xl md:text-5xl font-semibold text-text-primary tracking-tight max-w-3xl leading-tight">
                Four tabs around one camera button.
              </h2>
            </div>
            <p className="text-text-muted max-w-md leading-relaxed">
              Explore, Wellness, Library and Profile, with Scan raised in the centre of the tab
              bar so a photo is one tap from anywhere in the app.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-6">
            {screens.map((s, i) => (
              <motion.div
                key={s.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <PhoneFrame src={s.src} alt={s.alt} />
                <p className="mt-5 label-mono text-text-muted">{s.cap}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────── FEATURE GRID ───────────── */}
      <section id="features" className="border-b border-border bg-bg-secondary/40">
        <Container className="py-20 md:py-28">
          <SectionLabel number="·" label="WHAT'S INSIDE" />
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold text-text-primary tracking-tight max-w-4xl leading-tight">
            Six systems behind one <span className="text-accent">plant page.</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl border border-border bg-bg-primary p-7 hover:border-[var(--color-accent-border)] transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-success-light text-[var(--color-success)] inline-flex items-center justify-center">
                  <f.icon size={20} strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-text-primary tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-3 text-text-secondary leading-relaxed text-[15px]">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────── DEEP DIVES ───────────── */}
      <section className="border-b border-border">
        <Container className="py-20 md:py-28 space-y-24 md:space-y-32">
          {deepDives.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="lg:col-span-7">
                <p className="label-mono">
                  <span className="text-text-muted tabular">{d.label.split(' / ')[0]}</span>
                  <span className="text-accent"> / </span>
                  <span className="text-text-primary">{d.label.split(' / ')[1]}</span>
                </p>
                <p className="mt-6 text-success font-mono text-xs tracking-wider uppercase">
                  {d.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-3xl md:text-5xl font-semibold text-text-primary tracking-tight leading-[1.05] max-w-xl">
                  {d.title}
                </h3>
                <p className="mt-6 text-text-secondary text-lg leading-relaxed max-w-xl">{d.body}</p>
              </div>
              <div className="lg:col-span-5">
                <div className="relative max-w-xs mx-auto">
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-10 blur-3xl opacity-50"
                    style={{
                      background:
                        i % 2 === 0
                          ? 'radial-gradient(circle at 50% 50%, rgba(39,196,90,0.4) 0%, transparent 65%)'
                          : 'radial-gradient(circle at 50% 50%, rgba(127,77,243,0.4) 0%, transparent 65%)',
                    }}
                  />
                  <PhoneFrame src={d.shot} alt={d.alt} />
                </div>
              </div>
            </motion.div>
          ))}
        </Container>
      </section>

      {/* ───────────── INTEGRITY DOSSIER ───────────── */}
      <section className="border-b border-border bg-bg-secondary/40">
        <Container className="py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <SectionLabel number="·" label="HANDLING THE CLAIMS" />
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-text-primary tracking-tight leading-tight">
                A health-adjacent app should not sound like a doctor.
              </h2>
              <p className="mt-6 text-text-secondary text-lg leading-relaxed max-w-md">
                Benefit claims are a common rejection reason in this category, and a wrong one can
                hurt someone. So nothing is asserted without a grade and a source, the store copy
                carries no diagnosis, treatment or cure claim, and the app says where its knowledge
                ends.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-4 max-w-md">
                <PostureStat icon={Scale} k="Evidence" v="Graded" />
                <PostureStat icon={ScanEye} k="Reviewer" v="Re-ranks only" />
                <PostureStat icon={Siren} k="Red flags" v="Escalate" />
                <PostureStat icon={Image} k="Photos" v="Licensed" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {integrity.map((s) => (
                  <li
                    key={s}
                    className="flex gap-3 items-start text-text-secondary leading-relaxed rounded-xl border border-border bg-bg-primary p-4"
                  >
                    <span className="mt-0.5 flex-none w-5 h-5 rounded-full bg-success-light text-[var(--color-success)] inline-flex items-center justify-center">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────── FREE + PREMIUM ───────────── */}
      <section className="border-b border-border">
        <Container className="py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionLabel number="·" label="WHAT IT COSTS" />
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-text-primary tracking-tight leading-tight">
                Free to study. Premium to go further.
              </h2>
              <p className="mt-6 text-text-secondary text-lg leading-relaxed max-w-xl">
                Identification calls a paid vision service, so the free tier meters it by the month.
                The plant and tradition browser stays open to everyone, and store prices are the
                source of truth — the paywall never bills against a price the app made up.
              </p>

              <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-2 max-w-xl">
                {free.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-text-secondary">
                    <Sparkles
                      size={14}
                      className="mt-1.5 flex-none text-[var(--color-success)]"
                      strokeWidth={2}
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-border bg-bg-secondary p-8 overflow-hidden">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 30% 0%, rgba(39,196,90,0.14) 0%, transparent 55%)',
                  }}
                />
                <div className="relative">
                  <p className="label-mono text-text-muted">HERBORA PREMIUM</p>
                  <ul className="mt-5 space-y-5">
                    {plans.map((l) => (
                      <li key={l.k}>
                        <span className="font-mono text-sm text-text-primary">{l.k}</span>
                        <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{l.v}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 rounded-xl border border-border bg-bg-primary p-4">
                    <div className="flex items-center gap-2 text-text-primary">
                      <KeyRound size={14} strokeWidth={1.75} className="text-text-muted" />
                      <span className="font-mono text-sm">Universities and clinics</span>
                    </div>
                    <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                      The knowledge graph is also a read-only REST API, offered under licence with
                      keyed, rate-limited tiers.
                    </p>
                  </div>

                  <Link to="/contact" className="mt-6 block">
                    <Button className="w-full" size="lg">
                      Ask about licensing <ArrowRight size={14} strokeWidth={2} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────── BUILD SPEC ───────────── */}
      <section className="border-b border-border bg-bg-secondary/40">
        <Container className="py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <SectionLabel number="·" label="BUILD" />
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold text-text-primary tracking-tight leading-tight">
                One Expo app, one proxy that holds every key.
              </h2>
              <p className="mt-6 text-text-secondary text-lg leading-relaxed max-w-md">
                The app never calls a vendor. A Node proxy holds the Plant.id, Pl@ntNet and Anthropic
                keys, checks the caller&apos;s Firebase ID token, meters spend per pool, and caches
                reviewed identifications so a repeat photo costs nothing. Premium is confirmed with
                RevenueCat on the server, not trusted from a webhook claim alone, and the knowledge
                graph lives in Hasura over PostgreSQL.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border bg-bg-primary p-7 md:p-9">
                <p className="label-mono text-text-muted">Stack</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {stack.map((t) => (
                    <Badge key={t} variant="muted">
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
                  <SpecRow k="Status" v={<StatusDot status="live" />} />
                  <SpecRow k="Year" v="2026" mono />
                  <SpecRow k="Platforms" v="iOS · Android soon" />
                  <SpecRow k="Author" v="Next Tech Labs" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────── LEGAL & SUPPORT ───────────── */}
      <section className="border-b border-border">
        <Container className="py-14 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <SectionLabel number="·" label="LEGAL & SUPPORT" />
              <p className="mt-3 text-text-secondary max-w-xl">
                Herbora carries its own site at herbora.tech, and these are the exact URLs its
                store listings point at.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'herbora.tech', href: SITE },
                { label: 'Support', href: `${SITE}/support` },
                { label: 'Privacy', href: `${SITE}/privacy` },
                { label: 'Terms', href: `${SITE}/terms` },
                { label: 'Delete account', href: `${SITE}/delete-account` },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label-mono px-4 py-2 rounded-full border border-border text-text-secondary hover:text-accent hover:border-[var(--color-accent-border)] transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────── FINAL CTA ───────────── */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(at 30% 30%, rgba(39,196,90,0.18) 0%, transparent 55%),
              radial-gradient(at 70% 80%, rgba(127,77,243,0.18) 0%, transparent 50%)
            `,
          }}
        />
        <Container className="relative py-24 md:py-32 text-center">
          <SectionLabel number="·" label="WORK WITH US" className="justify-center" />
          <h2 className="mt-5 font-display text-3xl md:text-5xl lg:text-6xl font-semibold text-text-primary tracking-tight leading-[1.05] max-w-3xl mx-auto">
            Shipping into a category the stores review hardest?
          </h2>
          <p className="mt-6 text-text-secondary text-lg leading-relaxed max-w-xl mx-auto">
            Herbora went through App Review as a health-adjacent app: store copy with no efficacy
            claim, an AI pipeline arranged so it cannot invent a species, and licensed imagery the
            build checks itself. We build the same way for clients.
          </p>
          <div className="mt-10 flex flex-col items-center gap-6">
            <div>
              <p className="label-mono text-text-muted mb-3">GET THE APP</p>
              <HerboraBadges size="lg" className="justify-center" />
            </div>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Start a project <ArrowRight size={14} strokeWidth={2} />
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="outline" size="lg">
                  See more work
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

/**
 * @param {Object} props
 * @param {string} props.src
 * @param {string} props.alt
 */
function PhoneFrame({ src, alt }) {
  return (
    <div className="relative mx-auto w-full max-w-[15rem] rounded-[2rem] border border-border bg-bg-secondary p-1.5 shadow-2xl shadow-black/50">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="block w-full rounded-[1.6rem] aspect-[369/800] object-cover object-top"
      />
    </div>
  );
}

/**
 * @param {Object} props
 * @param {string} props.k
 * @param {string} props.v
 */
function Stat({ k, v }) {
  return (
    <div className="col-span-1">
      <dt className="label-mono text-text-muted">{k}</dt>
      <dd className="mt-1 font-mono text-text-primary text-sm tabular">{v}</dd>
    </div>
  );
}

/**
 * @param {Object} props
 * @param {React.ElementType} props.icon
 * @param {string} props.k
 * @param {string} props.v
 */
function PostureStat({ icon: Icon, k, v }) {
  return (
    <div className="rounded-xl border border-border bg-bg-primary p-4">
      <div className="flex items-center gap-2 text-text-muted">
        <Icon size={14} strokeWidth={1.75} />
        <span className="label-mono">{k}</span>
      </div>
      <p className="mt-2 font-mono text-text-primary tabular">{v}</p>
    </div>
  );
}

/**
 * @param {Object} props
 * @param {string} props.k
 * @param {React.ReactNode} props.v
 * @param {boolean} [props.mono=false]
 */
function SpecRow({ k, v, mono = false }) {
  return (
    <div>
      <p className="label-mono text-text-muted mb-1.5">{k}</p>
      <div className={mono ? 'font-mono text-text-primary tabular' : 'text-text-primary'}>{v}</div>
    </div>
  );
}
