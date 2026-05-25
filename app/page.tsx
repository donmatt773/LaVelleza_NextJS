import Link from "next/link";
import Image from "next/image";
import { Playfair_Display, Manrope } from "next/font/google";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-resort-display",
  weight: ["600", "700"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-resort-body",
  weight: ["400", "500", "600", "700"],
});

const highlights = [
  {
    title: "Oceanfront Villas",
    detail: "Private terraces, sunrise views, and handcrafted interiors inspired by local coastlines.",
  },
  {
    title: "Wellness Sanctuary",
    detail: "Daily yoga deck sessions, hydrotherapy pools, and spa rituals designed for deep rest.",
  },
  {
    title: "Curated Dining",
    detail: "Chef-led tasting menus featuring fresh seafood, garden herbs, and tropical produce.",
  },
];

const suites = [
  {
    name: "Lagoon Suite",
    size: "56 sqm",
    guests: "2 Adults",
    rate: "From P9,800 / night",
  },
  {
    name: "Cliffside Residence",
    size: "88 sqm",
    guests: "4 Guests",
    rate: "From P14,500 / night",
  },
  {
    name: "Garden Pavilion",
    size: "72 sqm",
    guests: "3 Adults",
    rate: "From P11,200 / night",
  },
];

export default function Home() {
  return (
    <main
      className={`${display.variable} ${body.variable} min-h-dvh overflow-x-clip bg-[#F7F4EE] text-[#3A2A1B]`}
      style={{ fontFamily: "var(--font-resort-body)" }}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-80px] top-[-120px] h-[320px] w-[320px] rounded-full bg-[#F6DA67]/35 blur-3xl" />
        <div className="absolute right-[-120px] top-[180px] h-[380px] w-[380px] rounded-full bg-[#FF9D56]/30 blur-3xl" />
        <div className="absolute left-[20%] top-[46%] h-[300px] w-[300px] rounded-full bg-[#63C7EE]/20 blur-3xl" />
      </div>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <a href="#home" className="inline-flex items-center rounded-xl bg-white/70 px-2 py-1 shadow-sm backdrop-blur">
          <Image
            src="/assets/lavelleza-logo.svg"
            alt="La Velleza Resort"
            width={220}
            height={112}
            priority
            style={{ width: "auto", height: "42px" }}
          />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#6A4A2B] md:flex">
          <a href="#experiences" className="transition hover:text-[#2A5DAF]">Experiences</a>
          <a href="#suites" className="transition hover:text-[#2A5DAF]">Suites</a>
          <a href="#footer" className="transition hover:text-[#2A5DAF]">Contact</a>
        </nav>

        <Link
          href="/admin"
          className="rounded-full border border-[#2A5DAF]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2A5DAF] transition hover:bg-[#2A5DAF] hover:text-[#F8F5EE]"
        >
          Staff Login
        </Link>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-16 pt-8 sm:px-10 md:grid-cols-[1.2fr_0.8fr] md:pt-16">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-[#FFE9CC] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B3732F]">
            Coastal Luxury Reimagined
          </p>
          <h1
            className="max-w-xl text-5xl leading-[1.05] text-[#5A3B1F] sm:text-6xl"
            style={{ fontFamily: "var(--font-resort-display)" }}
          >
            Reserve a serene seaside stay designed for slow mornings.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#6A4A2B] sm:text-lg">
            Discover villa suites, private wellness rituals, and sunset dining experiences tailored for romantic escapes and family retreats.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/customer"
              className="rounded-full bg-[#2A5DAF] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#F8F5EE] shadow-[0_12px_30px_rgba(42,93,175,0.28)] transition hover:bg-[#1E4F9A]"
            >
              Book Your Stay
            </Link>
            <a
              href="#suites"
              className="rounded-full border border-[#B3732F]/30 bg-white/70 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#B3732F] transition hover:bg-[#FFF2DF]"
            >
              Explore Suites
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[28px] border border-white/70 bg-gradient-to-br from-[#F6DA67] via-[#FFA14F] to-[#FF6D57] p-6 text-[#4A2E10] shadow-[0_24px_50px_rgba(111,69,35,0.26)]">
          <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute bottom-[-45px] left-[-20px] h-36 w-36 rounded-full bg-[#F2CF9B]/60 blur-2xl" />
          <p className="text-xs uppercase tracking-[0.18em] text-[#7A441A]">Featured Escape</p>
          <h2 className="mt-3 text-3xl leading-tight" style={{ fontFamily: "var(--font-resort-display)" }}>
            Horizon Deck Villa
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#603814]">
            Infinity plunge pool, butler service, tropical breakfast, and direct access to the private coral beach.
          </p>

          <div className="mt-8 grid gap-3 text-sm">
            <div className="rounded-xl border border-white/25 bg-white/10 px-4 py-3">
              <p className="text-[#7A441A]">Weekend Offer</p>
              <p className="mt-1 text-base font-semibold">2 nights + couples spa package</p>
            </div>
            <div className="rounded-xl border border-white/25 bg-white/10 px-4 py-3">
              <p className="text-[#7A441A]">Flexible check-in</p>
              <p className="mt-1 text-base font-semibold">From 1:00 PM with concierge pickup</p>
            </div>
          </div>
        </div>
      </section>

      <section id="experiences" className="mx-auto w-full max-w-6xl px-6 pb-14 sm:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="rounded-3xl border border-[#E8DCCB] bg-white/80 p-6 shadow-[0_12px_26px_rgba(110,86,56,0.1)] backdrop-blur">
              <h3 className="text-xl text-[#5A3B1F]" style={{ fontFamily: "var(--font-resort-display)" }}>
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#6A4A2B]">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="suites" className="mx-auto w-full max-w-6xl px-6 pb-16 sm:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B3732F]">Signature Rooms</p>
            <h2 className="mt-2 text-4xl text-[#5A3B1F]" style={{ fontFamily: "var(--font-resort-display)" }}>
              Spaces Crafted For Comfort
            </h2>
          </div>
          <Link
            href="/customer"
            className="rounded-full bg-[#B3732F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F5EE] transition hover:bg-[#8F5920]"
          >
            View Availability
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {suites.map((suite) => (
            <article key={suite.name} className="relative overflow-hidden rounded-3xl border border-[#E8DCCB] bg-[#FCFBF8] p-6">
              <div className="absolute right-[-28px] top-[-28px] h-24 w-24 rounded-full bg-[#EADCC7]" />
              <h3 className="relative text-2xl text-[#5A3B1F]" style={{ fontFamily: "var(--font-resort-display)" }}>
                {suite.name}
              </h3>
              <div className="relative mt-5 grid gap-2 text-sm text-[#6A4A2B]">
                <p>{suite.size}</p>
                <p>{suite.guests}</p>
                <p className="font-semibold text-[#2A5DAF]">{suite.rate}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="footer" className="bg-[#163D78] px-6 pb-7 pt-14 text-[#EAF3FF] sm:px-10">
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Image
              src="/assets/lavelleza-logo.svg"
              alt="La Velleza Resort"
              width={250}
              height={130}
              style={{ width: "auto", height: "50px" }}
            />
            <p className="mt-4 max-w-md text-sm leading-7 text-[#D6E8FF]">
              La Velleza Events Place and Hidden Resort blends tropical calm with boutique comfort for vacations, celebrations, and private retreats.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#AED1FF]">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EAF3FF]">
              <li><a href="#experiences" className="transition hover:text-[#F6DA67]">Resort Experiences</a></li>
              <li><a href="#suites" className="transition hover:text-[#F6DA67]">Suite Collection</a></li>
              <li><Link href="/customer" className="transition hover:text-[#F6DA67]">Booking Portal</Link></li>
              <li><Link href="/admin" className="transition hover:text-[#F6DA67]">Staff Access</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#AED1FF]">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D6E8FF]">
              <li>Main Coastal Road, Batangas, Philippines</li>
              <li>+63 917 000 2244</li>
              <li>reservations@lavellezaresort.com</li>
              <li>Daily concierge: 8:00 AM - 9:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 flex w-full max-w-6xl flex-col gap-3 border-t border-white/20 pt-5 text-xs text-[#BCD5F4] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} La Velleza Events Place and Hidden Resort. All rights reserved.</p>
          <p>Privacy Policy | Terms of Stay</p>
        </div>
      </footer>
    </main>
  );
}
