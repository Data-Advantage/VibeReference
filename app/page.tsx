import type { Metadata } from "next";
import Link from "next/link";
import { getCategoryWithCount, getAllTopics, CATEGORIES } from "@/lib/directory";
import CategoryCard from "@/components/CategoryCard";
import SearchBar from "@/components/SearchBar";
import { shareMetadata } from "@/lib/metadata";
import { CLUSTER, DATA_ADVANTAGE_STACK, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = shareMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
});

/*
 * Home page copy follows docs/brandscript.md (StoryBrand order):
 * want -> problem -> guide -> plan -> stack -> stakes/success -> browse -> next step.
 * Counts are computed from content/ at build time. Never type a count in.
 */

const PLAN = [
  {
    step: "1",
    title: "Choose your workflow",
    body: "CLI, IDE, cloud, self-hosted or app builder. Each one fits a different way of working. Start here before you look at vendors.",
    href: "/ai-development/ai-coding-agent-taxonomy",
    linkLabel: "Read the AI coding agent taxonomy",
  },
  {
    step: "2",
    title: "Compare the tools in your lane",
    body: "Side-by-side pages that name each tool's trade-offs, so you can see the catch before you sign up.",
    href: "/ai-development/claude-code-vs-cursor",
    linkLabel: "Example: Claude Code vs Cursor",
  },
  {
    step: "3",
    title: "Complete your stack",
    body: "Pick hosting, data, sign-in and billing once. Use the stack Data Advantage builds on as a starting point, or compare the options.",
    href: "/guides/choosing-your-tech-stack",
    linkLabel: "Choosing your tech stack",
  },
];

export default function HomePage() {
  const categories = getCategoryWithCount();
  const topics = getAllTopics();
  const totalCount = topics.length;
  const categoryCount = categories.length;

  const searchItems = topics.map((t) => ({
    slug: t.slug,
    title: t.title,
    category: t.category,
    categoryLabel: CATEGORIES.find((c) => c.slug === t.category)?.label || t.category,
  }));

  return (
    <div>
      {/* Hero: what the builder wants, the problem, one main button */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-sm font-semibold text-blue-700 mb-3">
            For solo founders who build with AI
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4 max-w-3xl">
            Choose the right way to build with AI, then the right tools.
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mb-8">
            Every AI coding tool says it does everything. VibeReference sorts them by how you
            actually work and shows the trade-offs, so you can pick once and get back to building.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <Link
              href="/ai-development/ai-coding-agent-taxonomy"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-center"
            >
              Choose your workflow
            </Link>
            <a
              href="#categories"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors text-center"
            >
              Or browse all {totalCount} articles
            </a>
          </div>
          <SearchBar items={searchItems} />
        </div>
      </section>

      {/* Problem */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Too many tools, and every one claims to do it all
          </h2>
          <div className="max-w-3xl space-y-3 text-gray-600">
            <p>
              New coding agents and app builders ship every week. Vendor pages all promise the
              same thing. Listicles rank tools without saying who each one is for.
            </p>
            <p>
              So every choice feels like a bet. Picking your tools shouldn&apos;t take longer
              than building your first version.
            </p>
          </div>
        </div>
      </section>

      {/* Guide: empathy + authority (true and checkable only) */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            A reference, sorted by the decisions you actually make
          </h2>
          <ul className="max-w-3xl space-y-2 text-gray-600 list-disc pl-5">
            <li>
              {totalCount} articles in {categoryCount} sections, grouped by builder decision
              instead of by vendor.
            </li>
            <li>
              Written as a reference, not a sales page: new articles must include a comparison
              table, decision matrix or trade-off list.
            </li>
            <li>
              Published by{" "}
              <a
                href="https://www.buildadataadvantage.com"
                className="text-blue-700 hover:text-blue-800 underline"
              >
                Data Advantage
              </a>
              , which builds and runs its own products and says openly which stack it uses.
            </li>
            <li>Free to read. No sign-up.</li>
          </ul>
        </div>
      </section>

      {/* Plan */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">How to use VibeReference</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-8 list-none m-0 p-0">
            {PLAN.map((item) => (
              <li key={item.step}>
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold mb-3"
                >
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{item.body}</p>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-blue-700 hover:text-blue-800 underline"
                >
                  {item.linkLabel}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The stack Data Advantage uses */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">The stack Data Advantage uses</h2>
          <p className="text-gray-600 max-w-3xl mb-6">
            One tested starting point, not the only right answer. This is what Data Advantage
            builds its own products on today. The linked pages compare each choice with the
            alternatives.
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DATA_ADVANTAGE_STACK.map((item) => (
              <div key={item.layer} className="bg-white border border-gray-200 rounded-lg p-4">
                <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  {item.layer}
                </dt>
                <dd className="m-0">
                  <Link
                    href={item.href}
                    className="font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                  >
                    {item.choice}
                  </Link>
                  <p className="text-sm text-gray-600 mt-1">{item.detail}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Stakes and success */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="border border-gray-200 rounded-lg p-6">
              <h2 className="font-semibold text-gray-900 mb-3">If you keep comparing</h2>
              <p className="text-sm text-gray-600">
                Weeks go into reading launch threads. You pick a tool because it was loud, find out
                it doesn&apos;t fit how you work, and rebuild. The product ships late, or not at all.
              </p>
            </div>
            <div className="border border-blue-200 bg-blue-50 rounded-lg p-6">
              <h2 className="font-semibold text-blue-900 mb-3">
                When you choose with the trade-offs in view
              </h2>
              <p className="text-sm text-blue-900">
                You know which kind of tool fits you, you pick a stack once, and your time goes
                into the product. Then you build it and launch it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories grid */}
      <section id="categories" className="px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by section</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.slug}
                href={`/${cat.slug}`}
                label={cat.label}
                description={cat.description}
                count={cat.count}
              />
            ))}
          </div>
        </div>
      </section>

      {/* All topics by category */}
      <section id="all-topics" className="px-6 lg:px-8 py-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">All {totalCount} articles</h2>
          {categories.map((cat) => {
            const catTopics = topics
              .filter((t) => t.category === cat.slug)
              .sort((a, b) => a.title.localeCompare(b.title));
            return (
              <div key={cat.slug} className="mb-10">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  <Link href={`/${cat.slug}`} className="hover:text-blue-600 transition-colors">
                    {cat.label}
                  </Link>
                  <span className="text-sm font-normal text-gray-500 ml-2">
                    {catTopics.length}
                  </span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {catTopics.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/${cat.slug}/${t.slug}`}
                      className="text-sm px-3 py-1.5 bg-white border border-gray-200 rounded-full hover:border-blue-300 hover:text-blue-600 transition-all text-gray-700"
                    >
                      {t.title}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Next step in the builder path */}
      <section className="bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-center">
            Chosen your tools? Build it, then launch it.
          </h2>
          <p className="text-blue-50 mb-8 max-w-2xl mx-auto text-center">
            VibeReference is the first step of the Data Advantage builder path.
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none m-0 p-0">
            {CLUSTER.map((site, i) => (
              <li key={site.name} className="bg-white/10 rounded-lg p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-50 mb-1">
                  Step {i + 1}
                </p>
                {site.current ? (
                  <p className="font-semibold text-white">{site.name} (you are here)</p>
                ) : (
                  <a href={site.url} className="font-semibold text-white underline hover:no-underline">
                    {site.name}
                  </a>
                )}
                <p className="text-sm text-blue-50 mt-1">{site.job}</p>
              </li>
            ))}
          </ol>
          <div className="text-center mt-8">
            <a
              href="https://www.vibeweek.ai"
              className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Build it with VibeWeek
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
