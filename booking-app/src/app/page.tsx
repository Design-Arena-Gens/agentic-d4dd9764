import Image from "next/image";
import { SearchForm } from "@/components/search-form";

type Destination = {
  name: string;
  location: string;
  description: string;
  image: string;
  price: string;
  rating: number;
};

type Collection = {
  title: string;
  tagline: string;
  image: string;
  perks: string[];
};

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

const heroStats = [
  { label: "Curated stays", value: "2.4k+" },
  { label: "Member reviews", value: "48k" },
  { label: "Cities worldwide", value: "190" },
];

const destinations: Destination[] = [
  {
    name: "Santorini Escape",
    location: "Cyclades, Greece",
    description: "Sunset suites carved into volcanic cliffs with infinity pools.",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
    price: "From $286/night",
    rating: 4.9,
  },
  {
    name: "Desert Mirage",
    location: "AlUla, Saudi Arabia",
    description: "Ultra-private desert domes paired with stargazing guides.",
    image:
      "https://images.unsplash.com/photo-1544986581-efac024faf62?auto=format&fit=crop&w=1600&q=80",
    price: "From $402/night",
    rating: 4.8,
  },
  {
    name: "Kyoto Solace",
    location: "Kyoto, Japan",
    description:
      "Machiya townhouses with onsen experiences and guided tea ceremonies.",
    image:
      "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=1600&q=80",
    price: "From $318/night",
    rating: 4.9,
  },
  {
    name: "Patagonia Lodge",
    location: "El Chaltén, Argentina",
    description: "Glass-fronted suites overlooking Fitz Roy and hidden glaciers.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80",
    price: "From $367/night",
    rating: 4.7,
  },
];

const collections: Collection[] = [
  {
    title: "Skyline Residences",
    tagline: "Design-led penthouses with private concierges in the world's tallest skylines.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1600&q=80",
    perks: ["Late checkout", "Tailored city experiences", "Chauffeur transfers"],
  },
  {
    title: "Wellness Sanctuaries",
    tagline:
      "Biophilic retreats blending forest bathing, thermal circuits, and mindful dining.",
    image:
      "https://images.unsplash.com/photo-1542317854-0d6f3a2701bf?auto=format&fit=crop&w=1600&q=80",
    perks: ["On-demand wellness coach", "Organic tasting menus", "Guided sunrise rituals"],
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Olivia Martinez",
    role: "Creative Director, NYC",
    quote:
      "Voyage turned my anniversary into an architectural dream. The concierge crafted a three-day story through Kyoto that felt hand-written for us.",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Liam Patel",
    role: "Founder, Singapore",
    quote:
      "Every stay recommendation balanced design, gastronomy, and sustainability. The predictive pricing saved us hours of research.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Sofia Ren",
    role: "Strategist, London",
    quote:
      "The Voyage app stitched transfers, restaurant drops, and spa holds without me lifting a finger. It is the future of frictionless travel planning.",
    avatar:
      "https://images.unsplash.com/photo-1542546068979-b6affb46ea3a?auto=format&fit=crop&w=600&q=80",
  },
];

const highlights = [
  {
    title: "Tailored Itineraries",
    description: "Smart itinerary engine learns your style to orchestrate perfect days and nights.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.59 14.37 21 21m-3-9a6 6 0 1 0-12 0 6 6 0 0 0 12 0ZM9.75 9.75h.008v.008H9.75V9.75Zm4.5 0h.008v.008h-.008V9.75ZM12 15.75c-1.012 0-1.954-.244-2.784-.675a.75.75 0 0 1 .216-1.408 9.243 9.243 0 0 1 5.136 0 .75.75 0 0 1 .216 1.408A6.482 6.482 0 0 1 12 15.75Z"
        />
      </svg>
    ),
  },
  {
    title: "Fluid Booking",
    description:
      "Hold suites across leading hotel brands with one tap and confirm later with live rate tracking.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 6H6.75A2.25 2.25 0 0 0 4.5 8.25v9A2.25 2.25 0 0 0 6.75 19.5h10.5A2.25 2.25 0 0 0 19.5 17.25v-9A2.25 2.25 0 0 0 17.25 6h-1.5M8.25 6V4.5A2.25 2.25 0 0 1 10.5 2.25h3A2.25 2.25 0 0 1 15.75 4.5V6m-7.5 5.25h7.5m-7.5 4.5h4.5"
        />
      </svg>
    ),
  },
  {
    title: "Experience Curators",
    description: "A global team of design-obsessed curators securing reservations others cannot.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6 text-blue-600"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m5.25 0a9.75 9.75 0 1 1-19.5 0 9.75 9.75 0 0 1 19.5 0Z"
        />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-100 via-slate-50 to-white text-slate-900">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[20%] top-[-10%] h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />
        <div className="absolute right-[15%] top-[40%] h-96 w-96 rounded-full bg-purple-300/20 blur-3xl" />
      </div>
      <header className="relative px-6 pt-8 sm:px-10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-3xl border border-white/40 bg-white/60 px-6 py-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
              V
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-slate-500">
                Voyage
              </p>
              <p className="text-xs text-slate-400">Travel reimagined</p>
            </div>
          </div>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a className="transition hover:text-slate-900" href="#destinations">
              Destinations
            </a>
            <a className="transition hover:text-slate-900" href="#collections">
              Collections
            </a>
            <a className="transition hover:text-slate-900" href="#experiences">
              Experiences
            </a>
            <a className="transition hover:text-slate-900" href="#stories">
              Stories
            </a>
          </div>
          <button className="hidden rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-700 md:inline-flex">
            Become a member
          </button>
          <button className="inline-flex h-10 w-14 items-center justify-center rounded-2xl border border-slate-200 text-sm font-medium text-slate-600 md:hidden">
            Menu
          </button>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto mt-16 max-w-6xl px-6 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.15fr,0.85fr] lg:items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-blue-600 ring-1 ring-blue-200/70 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                Curated by Voyage editors · 2024
              </div>
              <h1
                className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl xl:text-6xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                A new blueprint for immersive travel & hotel discovery.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
                Craft elevated stays and experiences across more than 190 cities.
                Voyage blends human tastemakers with design-first technology to
                deliver itineraries that feel tailor-made, every single time.
              </p>
              <div className="grid gap-6 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/40 bg-white/70 p-4 text-center shadow-md shadow-slate-900/5 backdrop-blur"
                  >
                    <p className="text-3xl font-semibold text-slate-900">
                      {stat.value}
                    </p>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-6 hidden h-24 w-24 rounded-full bg-gradient-to-br from-blue-200 via-white to-purple-200 blur-2xl lg:block" />
              <div className="relative rounded-[36px] border border-white/60 bg-white/70 p-1 shadow-2xl shadow-blue-500/10 backdrop-blur">
                <div className="rounded-[32px] bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 p-6 text-white">
                  <p className="text-sm font-light uppercase tracking-[0.35em] text-white/70">
                    member journey
                  </p>
                  <p className="mt-4 text-3xl font-medium">
                    Unlock limited-release stays in three taps.
                  </p>
                  <div className="mt-6 space-y-4 text-sm text-white/80">
                    <p className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs">
                        1
                      </span>
                      Save your inspiration board from real editor picks.
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs">
                        2
                      </span>
                      Hold suites across your favourite brands while Voyage
                      negotiates exclusives.
                    </p>
                    <p className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs">
                        3
                      </span>
                      Confirm, edit, and share itineraries with live updates to
                      your travel companions.
                    </p>
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-white/80">
                      Priority access lounges
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-white/80">
                      Dedicated travel stylists
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-white/80">
                      Carbon-neutral journeys
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-white/80">
                      Voyage point multipliers
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative z-10 -mt-10">
            <SearchForm />
          </div>
        </section>

        <section
          id="destinations"
          className="mx-auto mt-24 max-w-6xl px-6 sm:px-10 lg:mt-32"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-500">
                Trending now
              </p>
              <h2
                className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Destinations curated by our travel studio
              </h2>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-600">
              View all itineraries
              <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {destinations.map((destination) => (
              <article
                key={destination.name}
                className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/80 shadow-lg shadow-slate-900/5 backdrop-blur transition hover:-translate-y-1"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 40vw, 90vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/0" />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">
                    {destination.rating.toFixed(1)} ★
                  </div>
                </div>
                <div className="space-y-3 p-6">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {destination.name}
                    </h3>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                      {destination.location}
                    </p>
                  </div>
                  <p className="text-sm text-slate-600">
                    {destination.description}
                  </p>
                  <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                    <span>{destination.price}</span>
                    <button className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700">
                      Build plan
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="experiences"
          className="mx-auto mt-24 max-w-6xl px-6 sm:px-10 lg:mt-32"
        >
          <div className="grid gap-12 lg:grid-cols-[0.8fr,1.2fr] lg:items-center">
            <div className="space-y-8">
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-500">
                Why voyage
              </p>
              <h2
                className="text-3xl font-semibold text-slate-900 sm:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                A layered ecosystem designed for modern explorers
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Every itinerary begins with inspiration but ends with precision.
                Voyage synchronizes your favourite hotels, dining, art, and
                wellness rituals into one evolving canvas. Our curators unlock
                limited-release experiences while the platform keeps every
                detail living and breathing.
              </p>
              <div className="grid gap-6 sm:grid-cols-2">
                {highlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-lg shadow-slate-900/5 backdrop-blur"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
                      {highlight.icon}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-6 top-10 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl" />
              <div className="relative grid gap-6">
                <div className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Concierge feed
                  </h3>
                  <p className="mt-3 text-sm text-slate-600">
                    Follow the live feed of your Voyage curator. See confirmed
                    spa slots, restaurant drops, and private gallery openings as
                    they happen.
                  </p>
                  <div className="mt-5 flex items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/10 text-blue-600">
                      ★
                    </span>
                    Antoine confirmed a chef&apos;s table at Noma Kyoto · 2 mins
                    ago
                  </div>
                </div>
                <div className="rounded-3xl border border-white/60 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-6 text-white shadow-xl shadow-blue-500/30">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/70">
                    Smart alerts
                  </p>
                  <p className="mt-4 text-2xl font-medium">
                    Your Tokyo stay just dropped 14% in price. We locked it in.
                  </p>
                  <p className="mt-4 text-sm text-white/80">
                    Voyage monitors rates 24/7 so you never miss a better value
                    on hotels you already love.
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white">
                    Rate intel · Updated 4 mins ago
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="collections"
          className="mx-auto mt-24 max-w-6xl px-6 sm:px-10 lg:mt-32"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-500">
                Hotel collections
              </p>
              <h2
                className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Where architecture meets hospitality
              </h2>
            </div>
            <div className="flex gap-3">
              <button className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-600 transition hover:border-blue-300 hover:text-blue-600">
                Explore capsules
              </button>
              <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-700">
                Join waiting list
              </button>
            </div>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {collections.map((collection) => (
              <article
                key={collection.title}
                className="group relative overflow-hidden rounded-[36px] border border-white/60 bg-white/80 shadow-xl shadow-slate-900/10 backdrop-blur transition hover:-translate-y-1"
              >
                <div className="relative h-80 w-full">
                  <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1280px) 40vw, 90vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10" />
                  <div className="absolute bottom-6 left-6 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-slate-700">
                    Members only
                  </div>
                </div>
                <div className="space-y-4 p-8">
                  <h3 className="text-2xl font-semibold text-slate-900">
                    {collection.title}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {collection.tagline}
                  </p>
                  <ul className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    {collection.perks.map((perk) => (
                      <li
                        key={perk}
                        className="rounded-full border border-slate-200 px-3 py-1 text-slate-500"
                      >
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="stories"
          className="mx-auto mt-24 max-w-6xl px-6 sm:px-10 lg:mt-32"
        >
          <div className="rounded-[40px] border border-white/70 bg-white/80 p-10 shadow-2xl shadow-slate-900/10 backdrop-blur">
            <div className="grid gap-10 lg:grid-cols-[1fr,1.3fr] lg:items-center">
              <div className="space-y-6">
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-500">
                  Member stories
                </p>
                <h2
                  className="text-3xl font-semibold text-slate-900 sm:text-4xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Voices from those designing their own journeys
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  Hear how Voyage members redesign their travel rituals with
                  real-time concierge support, predictive pricing, and insider
                  partnerships in every city.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {testimonials.map((testimonial) => (
                  <figure
                    key={testimonial.name}
                    className="flex flex-col gap-4 rounded-3xl border border-white/60 bg-white/90 p-6 text-left shadow-lg shadow-slate-900/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <figcaption className="text-sm font-semibold text-slate-900">
                          {testimonial.name}
                        </figcaption>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                    <blockquote className="text-sm text-slate-600">
                      “{testimonial.quote}”
                    </blockquote>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto mt-24 max-w-6xl px-6 pb-16 sm:px-10 lg:mt-32">
        <div className="rounded-3xl border border-white/60 bg-slate-900/95 px-8 py-10 text-white shadow-2xl shadow-blue-500/20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-3">
              <p className="text-sm uppercase tracking-[0.4em] text-blue-300">
                Voyage private beta
              </p>
              <p
                className="text-3xl font-semibold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Build your next journey with design-led curation and human
                warmth.
              </p>
              <p className="text-sm text-white/70">
                Invitations open monthly. Members receive calendar sync, live
                group travel collaboration, and carbon-neutral routing.
              </p>
            </div>
            <form className="flex w-full flex-col gap-3 rounded-2xl bg-white/10 p-4 text-sm backdrop-blur lg:max-w-sm">
              <label className="text-xs uppercase tracking-[0.3em] text-white/60">
                Request an invitation
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="mt-2 h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-base text-white placeholder:text-white/50 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-300/40"
                />
              </label>
              <button
                type="submit"
                className="h-12 rounded-xl bg-white text-sm font-semibold text-slate-900 transition hover:bg-blue-100"
              >
                Notify me
              </button>
              <p className="text-[11px] text-white/50">
                No spam. Just hand-picked launch cities, seasonal drops, and
                beta invites.
              </p>
            </form>
          </div>
          <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Voyage Travel Studio. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <a className="transition hover:text-white" href="#">
                Terms
              </a>
              <a className="transition hover:text-white" href="#">
                Privacy
              </a>
              <a className="transition hover:text-white" href="#">
                Coordinate with us
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
