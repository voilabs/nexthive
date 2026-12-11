import Head from "next/head";
import Image from "next/image";
import {
  FaGithub,
  FaGitlab,
  FaGoogleDrive,
  FaServer,
  FaYandex,
} from "react-icons/fa6";
import { SiCodeberg, SiGitea, SiMega } from "react-icons/si";
import { Icon } from "@/components/site/Icon";
import { Reveal } from "@/components/site/Reveal";
import {
  Band,
  Cross,
  DownloadButton,
  GhostButton,
  GITHUB_URL,
  Kicker,
  LocaleAlternates,
  SiteFooter,
  SiteNav,
  VERSION,
} from "@/components/site/ui";
import { useI18n } from "@/i18n";

const H2 =
  "mt-4 font-display text-4xl md:text-[52px] font-medium tracking-[-0.02em] leading-[1.02] text-balance";

function SectionHead({ kicker, title, copy, center = false }) {
  return (
    <Reveal className={center ? "max-w-3xl mx-auto text-center" : "max-w-3xl"}>
      <Kicker>{kicker}</Kicker>
      <h2 className={H2}>{title}</h2>
      {copy ? (
        <p
          className={`mt-5 text-base md:text-lg text-[#5f665f] leading-relaxed ${center ? "mx-auto" : ""} max-w-2xl`}
        >
          {copy}
        </p>
      ) : null}
    </Reveal>
  );
}

function CheckItem({ children, tone = "ok", delay = 0 }) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className="flex items-start gap-3 text-[15px] text-[#40463f]"
    >
      <span
        className={`mt-0.5 w-5 h-5 shrink-0 rounded-full border flex items-center justify-center ${
          tone === "ok"
            ? "border-[#17714a]/20 bg-[#e2f5e8] text-[#177245]"
            : "border-black/10 bg-white text-[#a0642c]"
        }`}
      >
        <Icon
          name={tone === "ok" ? "check" : "minus"}
          size={11}
          strokeWidth={2.4}
        />
      </span>
      {children}
    </Reveal>
  );
}

function StatusChip({ state, labels }) {
  if (state === "running") {
    return (
      <span className="flex min-w-[96px] flex-col gap-1.5">
        <span className="font-display italic text-[13px] text-[#17714a]">
          {labels.running}
        </span>
        <span className="block h-1 w-full overflow-hidden rounded-full bg-[#17714a]/10">
          <span className="nh-progress block h-full w-full rounded-full bg-[#17714a]" />
        </span>
      </span>
    );
  }
  if (state === "queued") {
    return (
      <span className="inline-flex px-2 py-0.5 rounded bg-black/5 text-[#6b716b] text-[11px] font-semibold">
        {labels.queued}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#e2f5e8] text-[#177245] text-[11px] font-semibold">
      <Icon name="check" size={11} strokeWidth={2.2} /> {labels.done}
    </span>
  );
}

function HeroMock() {
  const { t } = useI18n();
  const home = t.home;
  const mock = home.mock;
  const lastRun = home.schedule.feed[home.schedule.feed.length - 1];

  return (
    <div className="relative">
      {/* Floating cards — the app's own notifications, lifted out of the window. */}
      <div className="nh-float pointer-events-none absolute -top-7 right-6 z-20 hidden md:flex items-center gap-3 rounded-lg border border-[#17714a]/25 bg-white px-4 py-3 text-[13px] font-semibold text-[#177245] shadow-[0_18px_40px_-18px_rgba(16,20,16,0.35)]">
        <span className="w-7 h-7 rounded-md bg-[#e2f5e8] flex items-center justify-center">
          <Icon name="check" size={14} strokeWidth={2.4} />
        </span>
        {home.how.push.confirmed}
      </div>
      <div
        className="nh-float pointer-events-none absolute -bottom-6 -left-4 z-20 hidden lg:flex items-center gap-3 rounded-lg border border-black/10 bg-white px-4 py-3 text-[13px] shadow-[0_18px_40px_-18px_rgba(16,20,16,0.35)]"
        style={{ animationDelay: "-3s" }}
      >
        <span className="font-mono text-[11px] text-[#9aa09a]">
          {lastRun.time}
        </span>
        <span className="font-medium text-[#40463f]">{lastRun.text}</span>
        {lastRun.chip ? (
          <span className="px-2 py-0.5 rounded bg-[#e2f5e8] text-[10px] font-bold text-[#177245]">
            {lastRun.chip}
          </span>
        ) : null}
      </div>

      <div className="relative w-full rounded-xl border border-black/10 overflow-hidden bg-white shadow-[0_40px_90px_-40px_rgba(16,20,16,0.35)]">
        <div className="flex overflow-x-auto bg-[#eceae5]">
          {mock.tabs.map((tab, i) => (
            <span
              key={tab}
              className={`flex-1 whitespace-nowrap px-5 py-3 text-xs font-semibold border-r border-black/8 last:border-r-0 flex items-center justify-center gap-2 ${
                i === 0 ? "bg-white text-[#101410]" : "text-[#8b918b]"
              }`}
            >
              {i === 0 ? (
                <span
                  className="nh-pulse w-1.5 h-1.5 rounded-full bg-[#177245]"
                  aria-hidden="true"
                />
              ) : null}
              {tab}
            </span>
          ))}
        </div>

        <div className="text-[#101410]">
          <div className="flex items-center justify-between px-4 py-3 border-b border-black/8">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#e4e4e0]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#e4e4e0]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#e4e4e0]" />
              </div>
              <span className="text-xs font-semibold text-[#40463f]">
                {mock.titleBar}
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101410] text-white text-[11px] font-semibold">
              <Icon name="commit" size={12} /> {mock.runAll}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-black/8">
                  {mock.columns.map((h) => (
                    <th
                      key={h}
                      className="px-4 py-2.5 font-grotesk text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9aa09a]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mock.rows.map((row) => (
                  <tr
                    key={row.folder}
                    className={`border-b border-black/5 last:border-b-0 transition-colors hover:bg-[#faf9f7] ${
                      row.state === "running" ? "bg-[#f3f8f4]" : ""
                    }`}
                  >
                    <td className="px-4 py-3 font-semibold">
                      <span className="flex items-center gap-2.5">
                        <span className="text-[#8d948d]">
                          <Icon name="folder" size={15} />
                        </span>
                        {row.folder}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#6b716b]">{row.profile}</td>
                    <td className="px-4 py-3 text-[#6b716b] font-mono text-xs">
                      {row.files}
                    </td>
                    <td className="px-4 py-3 text-[#6b716b]">{row.changes}</td>
                    <td className="px-4 py-3 text-[#6b716b]">{row.verify}</td>
                    <td className="px-4 py-3">
                      <StatusChip state={row.state} labels={mock.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Provider marks, paired with the localized names by position. */
const AVAILABLE_ICONS = [
  <FaGithub key="gh" size={18} />,
  <FaGitlab key="gl" size={18} />,
  <SiGitea key="gt" size={18} />,
  <SiCodeberg key="cb" size={18} />,
];

const PLANNED_ICONS = [
  <FaGoogleDrive key="gd" size={18} />,
  <FaYandex key="yd" size={18} />,
  <SiMega key="mega" size={18} />,
  <FaServer key="sf" size={18} />,
];

const ODOMETER = [
  { id: "d1", ch: "0" },
  { id: "d2", ch: "0" },
  { id: "c1", ch: "," },
  { id: "d3", ch: "0" },
  { id: "d4", ch: "0" },
  { id: "d5", ch: "0" },
  { id: "c2", ch: "," },
  { id: "d6", ch: "0" },
  { id: "d7", ch: "0" },
  { id: "d8", ch: "0" },
];

/* Digits the odometer wheels roll through before settling on 0. */
const ROLL = ["9", "8", "7", "6", "5", "4", "3", "2", "1", "0"];

function ProviderMarquee() {
  const { t } = useI18n();
  const items = [
    ...t.home.integrations.available.map(([name], i) => ({
      name,
      icon: AVAILABLE_ICONS[i],
      planned: false,
    })),
    ...t.home.integrations.planned.map((name, i) => ({
      name,
      icon: PLANNED_ICONS[i],
      planned: true,
    })),
  ];
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-black/10 bg-white/60 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="nh-marquee flex w-max">
        {loop.map((item, i) => (
          <span
            key={`${item.name}-${i}`}
            aria-hidden={i >= items.length ? "true" : undefined}
            className={`flex items-center gap-3 px-8 py-5 text-[15px] font-semibold whitespace-nowrap ${
              item.planned ? "text-[#9aa09a]" : "text-[#101410]"
            }`}
          >
            {item.icon}
            {item.name}
            {item.planned ? (
              <span className="px-1.5 py-0.5 rounded bg-black/5 text-[10px] font-bold text-[#8b918b]">
                {t.home.integrations.plannedChip}
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const { t } = useI18n();
  const home = t.home;
  return (
    <div className="min-h-screen bg-[#edece8] text-[#101410] font-sans">
      <Head>
        <title>{home.meta.title}</title>
        <meta name="description" content={home.meta.description} />
        <meta property="og:title" content={home.meta.ogTitle} key="title" />
        <meta
          property="og:description"
          content={home.meta.ogDescription}
          key="description"
        />
        <meta name="theme-color" content="#f6f5f2" />
        <link rel="icon" type="image/png" href="/brand/app-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/brand/app-icon.png" />
      </Head>
      <LocaleAlternates />

      <a
        className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-3 focus:left-3 focus:p-3 focus:bg-[#75e9a1] focus:text-[#07110b]"
        href="#main-content"
      >
        {t.nav.skip}
      </a>

      <SiteNav />

      <div className="overflow-x-clip">
        {/* HERO */}
        <Band>
          <div className="relative px-6 md:px-10">
            <div
              aria-hidden="true"
              className="nh-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
            />
            <div className="relative z-10 pt-16 md:pt-24 pb-16" id="top">
              <div className="flex flex-col items-center text-center">
                <Reveal>
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/80 py-1.5 pr-4 pl-1.5 text-[12px] font-medium text-[#40463f] shadow-sm">
                    <span className="rounded-full bg-[#101410] px-2 py-0.5 font-grotesk text-[10px] font-semibold tracking-[0.08em] text-white">
                      v{VERSION}
                    </span>
                    <span
                      className="nh-pulse w-1.5 h-1.5 rounded-full bg-[#177245]"
                      aria-hidden="true"
                    />
                    {home.hero.badge}
                  </span>
                </Reveal>
                <Reveal delay={80}>
                  <h1 className="mt-8 max-w-5xl font-display text-[48px] md:text-[80px] lg:text-[96px] font-medium tracking-[-0.03em] leading-[0.98] text-balance">
                    {home.hero.titleTop}{" "}
                    <span className="italic text-[#17714a]">
                      {home.hero.titleBottom}
                    </span>
                  </h1>
                </Reveal>
                <Reveal delay={160}>
                  <p className="mt-7 max-w-2xl text-base md:text-lg text-[#5f665f] leading-relaxed">
                    {home.hero.copy}
                  </p>
                </Reveal>
                <Reveal delay={220}>
                  <div className="mt-9 flex flex-wrap justify-center items-center gap-3">
                    <DownloadButton />
                    <GhostButton href={GITHUB_URL} external light>
                      {home.hero.exploreSource}
                      <Icon name="arrow" size={15} />
                    </GhostButton>
                  </div>
                </Reveal>
                <Reveal delay={280}>
                  <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#6b716b]">
                    {home.hero.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <Icon
                          name="check"
                          size={13}
                          className="text-[#177245]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              <Reveal delay={200} className="mt-16 md:mt-20">
                <HeroMock />
              </Reveal>
            </div>
          </div>
        </Band>

        {/* FACT STRIP */}
        <Band>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {home.facts.map(([v, l], i) => (
              <Reveal
                key={l}
                delay={i * 70}
                className={`px-6 py-9 border-black/10 ${i % 2 === 0 ? "border-r" : ""} ${
                  i < 2 ? "border-b lg:border-b-0" : ""
                } ${i === 2 ? "lg:border-r" : ""}`}
              >
                <strong className="block font-display text-4xl md:text-5xl font-medium tracking-tight text-[#101410]">
                  {v}
                </strong>
                <span className="block mt-2 text-[#8b918b] text-[13px] leading-snug max-w-[220px]">
                  {l}
                </span>
              </Reveal>
            ))}
          </div>
        </Band>

        <main id="main-content">
          {/* BEFORE / AFTER — one bento instead of two stacked bands */}
          <Band id="product" innerClassName="px-6 md:px-10 py-20 md:py-28">
            <Cross className="-top-[8px] -left-[8px]" />
            <Cross className="-top-[8px] -right-[8px]" />
            <div className="grid lg:grid-cols-2 gap-5">
              <Reveal className="flex flex-col rounded-2xl border border-black/10 bg-[#efeeea] overflow-hidden">
                <div className="p-8 md:p-10">
                  <span className="font-grotesk text-[11px] font-semibold tracking-[0.18em] uppercase text-[#a0642c]">
                    {home.problem.kicker}
                  </span>
                  <h2 className={H2}>{home.problem.title}</h2>
                  <ul className="mt-8 space-y-3.5">
                    {home.problem.items.map((p) => (
                      <CheckItem key={p} tone="bad">
                        {p}
                      </CheckItem>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto px-8 md:px-10 pb-0">
                  <div className="rounded-t-xl border border-b-0 border-black/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden">
                    <div className="px-4 py-3 border-b border-black/8 text-xs font-semibold text-[#6b716b] flex items-center gap-2">
                      <Icon
                        name="folder"
                        size={14}
                        className="text-[#9aa09a]"
                      />
                      {home.problem.folderLabel}
                    </div>
                    <div className="divide-y divide-black/5">
                      {home.problem.files.map(([name, date]) => (
                        <div
                          key={name}
                          className="flex items-center justify-between px-4 py-3 text-[13px]"
                        >
                          <span className="flex items-center gap-2.5 font-medium text-[#40463f]">
                            <Icon
                              name="file"
                              size={14}
                              className="text-[#b0b5af]"
                            />
                            {name}
                          </span>
                          <span className="text-xs text-[#9aa09a]">{date}</span>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-3 border-t border-black/8 bg-[#faf9f7] font-display italic text-sm text-[#6b716b]">
                      {home.problem.question}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal
                delay={120}
                className="flex flex-col rounded-2xl border border-[#17714a]/20 bg-gradient-to-b from-[#e7f1e9] to-[#f6f5f2] overflow-hidden"
              >
                <div className="p-8 md:p-10">
                  <Kicker>{home.product.kicker}</Kicker>
                  <h2 className={H2}>{home.product.title}</h2>
                  <ul className="mt-8 space-y-3.5">
                    {home.product.items.map((p) => (
                      <CheckItem key={p}>{p}</CheckItem>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto px-8 md:px-10">
                  <div className="rounded-t-xl border border-b-0 border-black/10 bg-white p-2 pb-0 shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
                    <div className="relative overflow-hidden aspect-[1.58] rounded-t-lg bg-[#0a0d0b]">
                      <Image
                        className="w-full h-full object-cover object-top"
                        src="/images/nexthive-dashboard.png"
                        alt={home.product.imageAlt}
                        width={1176}
                        height={749}
                        quality={100}
                        sizes="(max-width: 1024px) calc(100vw - 48px), 560px"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </Band>

          {/* HOW IT WORKS */}
          <Band id="how-it-works" innerClassName="px-6 md:px-10 py-20 md:py-28">
            <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-end mb-14">
              <SectionHead kicker={home.how.kicker} title={home.how.title} />
              <Reveal
                as="p"
                className="text-[15px] text-[#5f665f] leading-relaxed lg:pb-2 max-w-sm"
              >
                {home.how.copy}
              </Reveal>
            </div>

            <div className="relative grid md:grid-cols-3 gap-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[38px] left-[16%] right-[16%] hidden md:block border-t border-dashed border-[#17714a]/30"
              />
              {home.how.steps.map((step, i) => (
                <Reveal
                  as="article"
                  key={step.number}
                  delay={i * 120}
                  className="relative flex flex-col rounded-2xl border border-black/10 bg-white overflow-hidden transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(16,20,16,0.3)]"
                >
                  <div className="p-7 pb-5">
                    <div className="flex items-center justify-between">
                      <span className="relative z-10 flex w-11 h-11 items-center justify-center rounded-full border border-[#17714a]/25 bg-[#e2f5e8] font-display text-lg text-[#17714a]">
                        {step.number}
                      </span>
                      <span className="font-grotesk text-[10px] font-semibold tracking-[0.18em] uppercase text-[#9aa09a]">
                        {home.how.stepLabel} {step.number}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[26px] font-medium tracking-tight leading-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#5f665f] leading-relaxed">
                      {step.copy}
                    </p>
                  </div>
                  <div className="mt-auto border-t border-black/8 bg-[#faf9f7] p-5 min-h-[160px]">
                    {i === 0 ? (
                      <div className="space-y-2">
                        {home.how.folders.map(([name, on]) => (
                          <div
                            key={name}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-md border text-xs font-medium ${
                              on
                                ? "border-[#17714a]/20 bg-white text-[#40463f]"
                                : "border-black/8 bg-white/60 text-[#a5aaa4] line-through"
                            }`}
                          >
                            <span
                              className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${
                                on
                                  ? "border-[#177245] bg-[#177245] text-white"
                                  : "border-black/15 bg-white"
                              }`}
                            >
                              {on ? (
                                <Icon name="check" size={9} strokeWidth={3} />
                              ) : null}
                            </span>
                            {name}
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {i === 1 ? (
                      <div className="rounded-md bg-[#0b0f0c] p-3 font-mono text-[11px] leading-6 text-[#9aa7a0]">
                        {home.how.scanLog.map((line, index) => (
                          <div
                            key={line}
                            className={
                              index === 2 || index === 3
                                ? "text-[#75e9a1]"
                                : index === 4
                                  ? "text-[#5d6a62]"
                                  : undefined
                            }
                          >
                            {line}
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {i === 2 ? (
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between px-3 py-2 rounded-md border border-black/8 bg-white font-mono text-[11px] text-[#40463f]">
                          <span>{home.how.push.commit}</span>
                          <span className="text-[#9aa09a]">
                            {home.how.push.commitNote}
                          </span>
                        </div>
                        <div className="flex items-center justify-between px-3 py-2 rounded-md border border-black/8 bg-white font-mono text-[11px] text-[#40463f]">
                          <span>{home.how.push.pushLine}</span>
                          <span className="text-[#9aa09a]">
                            {home.how.push.pushNote}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-[#17714a]/25 bg-[#e2f5e8] font-semibold text-[#177245]">
                          <Icon name="check" size={12} strokeWidth={2.5} />
                          {home.how.push.confirmed}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </Band>

          {/* SCHEDULING — bento */}
          <Band innerClassName="px-6 md:px-10 py-20 md:py-28">
            <Cross className="-top-[8px] -left-[8px]" />
            <Cross className="-top-[8px] -right-[8px]" />
            <SectionHead
              kicker={home.schedule.kicker}
              title={home.schedule.title}
              copy={home.schedule.copy}
            />
            <div className="mt-14 grid lg:grid-cols-3 gap-5">
              <Reveal className="lg:col-span-2 lg:row-span-2 rounded-2xl border border-black/10 bg-gradient-to-b from-[#e7efe8] to-[#f3f5f1] overflow-hidden">
                <div className="flex overflow-x-auto border-b border-black/10 bg-white/60">
                  {home.schedule.tabs.map((tab, i) => (
                    <span
                      key={tab}
                      className={`px-5 py-3.5 text-[13px] font-semibold whitespace-nowrap border-r border-black/10 ${
                        i === 0
                          ? "bg-white text-[#101410] shadow-[inset_0_-2px_0_#177245]"
                          : "text-[#8b918b]"
                      }`}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
                <div className="p-6 md:p-10 space-y-3">
                  {home.schedule.feed.map((run, i) => {
                    const muted = i === 0;
                    const ok = i === home.schedule.feed.length - 1;
                    return (
                      <Reveal
                        key={`${run.time}-${run.text}`}
                        delay={i * 90}
                        className={`flex items-center gap-3 px-4 py-3.5 rounded-lg border bg-white text-[13px] shadow-sm ${
                          ok
                            ? "border-[#17714a]/30 ring-4 ring-[#17714a]/5"
                            : "border-black/8"
                        } ${muted ? "opacity-60" : ""}`}
                      >
                        <span className="font-mono text-[11px] text-[#9aa09a]">
                          {run.time}
                        </span>
                        <span className="flex-1 font-medium text-[#40463f]">
                          {run.text}
                        </span>
                        {run.chip ? (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              ok
                                ? "bg-[#e2f5e8] text-[#177245]"
                                : "bg-black/5 text-[#6b716b]"
                            }`}
                          >
                            {run.chip}
                          </span>
                        ) : null}
                      </Reveal>
                    );
                  })}
                </div>
              </Reveal>
              {home.schedule.features.map(([icon, title, copy], i) => (
                <Reveal
                  key={title}
                  delay={100 + i * 80}
                  className={`rounded-2xl border border-black/10 bg-white p-6 ${
                    i === 2 ? "lg:col-span-3" : ""
                  }`}
                >
                  <span className="w-10 h-10 rounded-lg border border-[#17714a]/20 bg-[#eef6ef] text-[#17714a] flex items-center justify-center">
                    <Icon name={icon} size={18} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-medium tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5f665f] leading-relaxed">
                    {copy}
                  </p>
                </Reveal>
              ))}
            </div>
          </Band>

          {/* INTEGRATIONS */}
          <Band id="integrations" innerClassName="py-20 md:py-28">
            <div className="px-6 md:px-10 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-end mb-12">
              <SectionHead
                kicker={home.integrations.kicker}
                title={home.integrations.title}
              />
              <Reveal
                as="p"
                className="text-[15px] text-[#5f665f] leading-relaxed lg:pb-2 max-w-sm"
              >
                {home.integrations.copyBefore}
                <span className="font-mono text-[13px]">
                  nexthive-&lt;profile&gt;
                </span>
                {home.integrations.copyAfter}
              </Reveal>
            </div>

            <ProviderMarquee />

            <div className="px-6 md:px-10 mt-12 grid md:grid-cols-3 gap-5">
              <Reveal className="rounded-2xl border border-black/10 bg-white p-5">
                <h3 className="font-grotesk text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9aa09a] pb-3 border-b border-black/10 mb-4">
                  {home.integrations.availableHeading}
                </h3>
                <div className="space-y-2">
                  {home.integrations.available.map(([name, note], i) => (
                    <div
                      key={name}
                      className="flex items-center gap-3 p-2.5 rounded-lg transition-colors hover:bg-[#faf9f7]"
                    >
                      <span className="w-9 h-9 shrink-0 rounded-md bg-[#101410] text-white flex items-center justify-center">
                        {AVAILABLE_ICONS[i]}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold">
                          {name}
                        </span>
                        <span className="block text-xs text-[#8b918b] truncate">
                          {note}
                        </span>
                      </div>
                      <span className="ml-auto text-[#177245]">
                        <Icon name="check" size={15} strokeWidth={2.2} />
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal
                delay={100}
                className="rounded-2xl border border-dashed border-black/15 bg-white/50 p-5"
              >
                <h3 className="font-grotesk text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9aa09a] pb-3 border-b border-black/10 mb-4">
                  {home.integrations.plannedHeading}
                </h3>
                <div className="space-y-2">
                  {home.integrations.planned.map((name, i) => (
                    <div
                      key={name}
                      className="flex items-center gap-3 p-2.5 rounded-lg"
                    >
                      <span className="w-9 h-9 shrink-0 rounded-md bg-[#e9e8e4] text-[#6b716b] flex items-center justify-center">
                        {PLANNED_ICONS[i]}
                      </span>
                      <span className="text-sm font-semibold text-[#6b716b]">
                        {name}
                      </span>
                      <span className="ml-auto px-2 py-0.5 rounded bg-black/5 text-[10px] font-bold text-[#8b918b]">
                        {home.integrations.plannedChip}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[#9aa09a]">
                  {home.integrations.plannedNote}
                </p>
              </Reveal>

              <Reveal
                delay={200}
                className="rounded-2xl border border-[#17714a]/15 bg-[#eef6ef] p-5"
              >
                <h3 className="font-grotesk text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5d8a6c] pb-3 border-b border-[#17714a]/15 mb-4">
                  {home.integrations.everyHeading}
                </h3>
                <div className="space-y-2">
                  {home.integrations.every.map(([icon, text]) => (
                    <div
                      key={text}
                      className="flex items-center gap-3 p-2.5 rounded-lg"
                    >
                      <span className="w-9 h-9 shrink-0 rounded-md bg-white border border-[#17714a]/20 text-[#17714a] flex items-center justify-center">
                        <Icon name={icon} size={16} />
                      </span>
                      <span className="text-sm font-medium text-[#2c4436]">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </Band>

          {/* TRUST / VERIFICATION */}
          <Band>
            <div className="grid lg:grid-cols-2">
              <div className="px-6 md:px-10 py-20 md:py-28 lg:border-r border-black/10">
                <SectionHead
                  kicker={home.trust.kicker}
                  title={home.trust.title}
                  copy={home.trust.copy}
                />
                <ul className="mt-9 space-y-4">
                  {home.trust.items.map((p, i) => (
                    <CheckItem key={p} delay={i * 70}>
                      {p}
                    </CheckItem>
                  ))}
                </ul>
              </div>
              <div className="px-6 md:px-10 py-20 md:py-28 bg-[#0b0f0c] text-white flex items-center relative overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(117,233,161,0.12), transparent)",
                  }}
                />
                <div className="relative w-full max-w-md mx-auto rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center gap-1.5 px-1 pb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  </div>
                  <div className="space-y-2">
                    {home.trust.diff.map(([badge, file, note], i) => (
                      <Reveal
                        key={file}
                        delay={i * 110}
                        className="flex items-center gap-3 p-3 rounded-md border border-white/8 bg-white/5 font-mono text-xs text-[#dce2ec]"
                      >
                        <span className="w-5 h-5 rounded bg-[#75e9a1]/10 text-[#75e9a1] flex items-center justify-center font-bold">
                          {badge}
                        </span>
                        <span className="flex-1">{file}</span>
                        <span className="text-[#6f7a8b]">{note}</span>
                      </Reveal>
                    ))}
                    <Reveal
                      delay={home.trust.diff.length * 110 + 100}
                      className="flex items-center gap-3 p-3.5 mt-3 rounded-md border border-[#75e9a1]/25 bg-[#75e9a1]/10 text-[#b8efca] text-sm font-semibold"
                    >
                      <Icon
                        name="check"
                        size={16}
                        strokeWidth={2.4}
                        className="text-[#75e9a1]"
                      />
                      {home.trust.confirmed}
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          </Band>

          {/* FAQ */}
          <Band id="faq" innerClassName="px-6 md:px-10 py-20 md:py-28">
            <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
              <Reveal className="lg:sticky lg:top-28 self-start">
                <h2 className="font-display text-5xl md:text-6xl font-medium tracking-tight">
                  {home.faq.title}
                </h2>
                <p className="mt-5 text-[15px] text-[#5f665f] leading-relaxed max-w-xs">
                  {home.faq.copyBefore}
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 decoration-black/30 hover:text-[#101410]"
                  >
                    {home.faq.copyLink}
                  </a>
                  {home.faq.copyAfter}
                </p>
              </Reveal>
              <div className="space-y-2.5">
                {home.faq.items.map((item, i) => (
                  <Reveal key={item.q} delay={i * 50}>
                    <details className="group rounded-xl border border-black/10 bg-white px-5 transition-shadow open:shadow-[0_20px_40px_-28px_rgba(16,20,16,0.35)]">
                      <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[15px] font-semibold hover:text-[#17714a] transition-colors">
                        {item.q}
                        <span className="shrink-0 w-7 h-7 rounded-full border border-black/10 bg-[#faf9f7] flex items-center justify-center text-[#6b716b] transition-transform group-open:rotate-45 group-open:bg-[#e2f5e8] group-open:text-[#177245]">
                          <Icon name="plus" size={13} strokeWidth={2} />
                        </span>
                      </summary>
                      <p className="pb-6 pr-10 text-sm text-[#5f665f] leading-relaxed">
                        {item.a}
                      </p>
                    </details>
                  </Reveal>
                ))}
              </div>
            </div>
          </Band>

          {/* SECURITY */}
          <Band id="security" innerClassName="px-6 md:px-10 py-20 md:py-28">
            <Reveal className="bg-[#0a0d0b] rounded-3xl px-8 py-16 md:px-16 md:py-24 text-white relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  backgroundImage: `
                    radial-gradient(ellipse 55% 60% at 50% 0%, rgba(117,233,161,0.14), transparent),
                    linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)
                  `,
                  backgroundSize: "100% 100%, 48px 48px, 48px 48px",
                }}
              />
              <div className="relative text-center max-w-2xl mx-auto">
                <Kicker dark>{home.security.kicker}</Kicker>
                <h2 className="mt-4 font-display text-4xl md:text-6xl font-medium tracking-[-0.02em] leading-[1.02] text-balance">
                  {home.security.title}
                </h2>
                <p className="mt-6 text-[#8e9b93] text-base md:text-lg leading-relaxed">
                  {home.security.copy}
                </p>
                <div className="mt-9">
                  <DownloadButton dark />
                </div>
                <p className="mt-8 text-[#6c776e] text-xs max-w-md mx-auto">
                  {home.security.note}
                </p>
              </div>
              <div className="relative flex flex-wrap justify-center gap-3 mt-12 pt-8 border-t border-white/10 text-[13px] text-[#aab5ac]">
                {home.security.badges.map((badge) => (
                  <span
                    key={badge}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5"
                  >
                    <Icon name="check" size={13} className="text-[#75e9a1]" />
                    {badge}
                  </span>
                ))}
              </div>
            </Reveal>
          </Band>

          {/* ZERO COUNTER */}
          <Band
            rule={false}
            innerClassName="px-6 md:px-10 py-24 md:py-32 text-center overflow-hidden"
          >
            <p className="font-grotesk text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9aa09a]">
              {home.counter.kicker}
            </p>
            <Reveal
              variant="nh-roll"
              className="mt-8 flex justify-center items-center gap-1.5 md:gap-2 select-none"
              aria-hidden="true"
            >
              {ODOMETER.map((cell, i) =>
                cell.ch === "," ? (
                  <span
                    key={cell.id}
                    className="font-grotesk text-4xl md:text-6xl text-[#b8bcb6] pb-2"
                  >
                    ,
                  </span>
                ) : (
                  <span
                    key={cell.id}
                    className="relative w-11 h-16 md:w-16 md:h-24 overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm font-grotesk text-4xl md:text-6xl font-medium text-[#2c332d]"
                  >
                    <span
                      className="nh-roll-strip absolute inset-x-0 bottom-0 flex flex-col"
                      style={{ "--nh-delay": `${i * 70}ms` }}
                    >
                      {ROLL.map((d) => (
                        <span
                          key={d}
                          className="flex h-16 md:h-24 items-center justify-center"
                        >
                          {d}
                        </span>
                      ))}
                    </span>
                    <span className="absolute inset-x-0 top-1/2 h-px bg-black/8" />
                  </span>
                ),
              )}
            </Reveal>
            <p className="mt-8 text-[15px] text-[#5f665f] max-w-md mx-auto leading-relaxed">
              {home.counter.copy}
            </p>
          </Band>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
