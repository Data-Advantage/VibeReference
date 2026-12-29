import Link from "next/link";

/** Shared layout for the plain-language legal pages (/policy and /terms). */
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-700 transition-colors">
            Home
          </Link>
          <span aria-hidden="true"> / </span>
          <span className="text-gray-700">{title}</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-2">
          {title}
        </h1>
        <p className="text-sm text-gray-500 mb-8">Last updated {updated}</p>
        <div className="prose prose-gray max-w-none prose-h2:text-xl prose-h2:mt-8 prose-p:leading-7 prose-a:text-blue-700">
          {children}
        </div>
      </div>
    </div>
  );
}
