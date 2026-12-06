import { ArrowUpRight, Compass, Flower2, ShieldCheck, Sparkles, Megaphone } from "lucide-react";

const CURATED_EXPERIENCES = [
  {
    badge: "Flagship Eco-Sanctuary",
    title: "Vallarta Botanical Garden",
    location: "Cabo Corrientes · South Shore",
    description:
      "Private curator-led orchid and cloud-forest walks, hummingbird conservatory mornings, and custom farm-to-table lunches overlooking the Horcones River canyon.",
    tags: ["Private Botanical Walk", "Owner-Vetted", "Eco-Tourism"],
    featured: true,
  },
  {
    badge: "Private Maritime",
    title: "Banderas Bay Private Catamaran & Cove Gatherings",
    location: "Marina Vallarta · Yelapa & Majahuitas",
    description:
      "Vetted private vessels with bilingual captains, chef-prepared Pacific crudo, and quiet anchorage itineraries designed for luxury villa guests and small celebrations.",
    tags: ["Private Charter", "Concierge Vetted", "Villa Groups"],
  },
  {
    badge: "Founder-Led Series · By Reservation",
    title: "The Verified Vallarta Walking Tour",
    location: "Zona Romántica & Versalles",
    description:
      "An intimate, invitation-only culinary and craft walk hosted directly with the local founders, chefs, and artisans we personally know and interview on camera.",
    tags: ["Direct Owner Access", "Small Group", "Private Booking"],
  },
];

export default function LuxuryConciergeShowcase() {
  return (
    <section
      id="verified-collection"
      className="border-y border-stone-200 bg-[#faf7f2] py-20 text-stone-900"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Positioning Header */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
            <ShieldCheck className="h-4 w-4" />
            Verified Vallarta · Trust-First Luxury Concierge
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
            Private tours, botanical sanctuaries &amp; curated gatherings, vetted in person.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            Built for discerning travelers, luxury Airbnb hosts, and private villa concierges who refuse tourist traps.
            Every experience is personally inspected and backed by direct founder relationships in Puerto Vallarta.
          </p>
        </div>

        {/* Curated Anchor Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CURATED_EXPERIENCES.map((item) => (
            <article
              key={item.title}
              className={`flex flex-col justify-between rounded-xl border p-6 transition-shadow hover:shadow-md ${
                item.featured
                  ? "border-amber-700/40 bg-white shadow-sm"
                  : "border-stone-200 bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-wider text-amber-800">
                  <span className="inline-flex items-center gap-1.5">
                    {item.featured ? <Flower2 className="h-3.5 w-3.5" /> : <Compass className="h-3.5 w-3.5" />}
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-stone-950">{item.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-stone-500">
                  {item.location}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-stone-100 pt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* B2B Digital Services & Airbnb Lead-Gen Engine */}
        <div className="mt-12 rounded-2xl bg-stone-950 p-8 text-stone-100 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                <Megaphone className="h-4 w-4" />
                For Eco-Tourism, Luxury Hospitality &amp; Villa Hosts
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                More than a directory: a live digital growth engine for Puerto Vallarta&apos;s finest businesses.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                Backed by KUPURI Media, we produce on-location founder interviews, editorial video ads, and high-intent
                Google &amp; Meta Ads campaigns that connect eco-tourism sanctuaries, boutique hotels, and luxury Airbnb
                hosts directly with high-value international travelers.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="/claim"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-400"
              >
                <Sparkles className="h-4 w-4" />
                Request a Founder Interview &amp; Listing
              </a>
              <a
                href="#booking"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-stone-700 bg-stone-900 px-6 text-sm font-medium text-white transition-colors hover:border-amber-400"
              >
                Partner on Google &amp; Meta Ads
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
