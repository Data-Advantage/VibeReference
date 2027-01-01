---
title: "Sitemaps: What Google Uses and How to Check Yours"
description: "A sitemap lists the pages you want Google to find. See which fields Google ignores, how to build one in Next.js, and how to check that it is being read."
lastReviewed: "2027-01-01"
---

# Sitemaps: What Google Uses and How to Check Yours

A sitemap is a file that lists the pages you want search engines to find, like a table of contents for your site. It helps Google discover pages. It doesn't make Google index or rank them, so the useful work is keeping the list honest and checking that Google has read the latest version.

## Do You Need One?

| Your site | Sitemap? |
|-----------|----------|
| New, with few links from other sites | Yes |
| More than about 500 pages | Yes |
| Pages that few other pages link to | Yes, and add links to them too |
| Lots of images or video you want found in search | Yes |
| Under about 500 pages, all reachable by links from the home page | Optional |

The 500-page line is [Google's own rule of thumb](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview). If your framework can generate the file, add one anyway. It costs almost nothing, and it gives you a way to measure indexing.

## Which Fields Google Uses

Many examples fill in four fields for each page. Google [uses two at most](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap):

| Field | What Google does with it | What to do |
|-------|--------------------------|------------|
| `loc` | Reads it as the page address | Use the full, final address, with `https` and the right `www` choice |
| `lastmod` | Uses it if it is consistently accurate | Set it to the last real change, or leave it out |
| `changefreq` | Ignores it | Skip it |
| `priority` | Ignores it | Skip it |

The common mistake is setting `lastmod` to the time of the build. Every deploy then claims that every page just changed. Google says that when the dates don't match reality, [it stops believing them](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping). A missing date is better than a false one. A real change means the main content, links or structured data, not the year in your footer.

## Build One in Next.js

Add `app/sitemap.ts`. Next.js turns it into `/sitemap.xml`.

```ts
import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";

const BASE_URL = "https://www.example.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  return [
    { url: BASE_URL },
    { url: `${BASE_URL}/pricing` },
    ...posts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt, // the date the content changed
    })),
  ];
}
```

The [Next.js reference](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) covers images, video, languages and splitting large sitemaps. Its examples use `new Date()` for `lastModified`. Swap in a real date from your content.

One file can hold up to 50,000 addresses or 50 MB. Past that, split it and list the parts in a sitemap index.

Then point to it from `robots.txt`, so every search engine can find it:

```txt
Sitemap: https://www.example.com/sitemap.xml
```

## What Belongs in It

List only pages you would be happy for a stranger to land on from search.

| Include | Leave out |
|---------|-----------|
| Public pages that load normally | Pages that redirect or return an error |
| The preferred address of each page | Duplicates, such as versions with tracking or sort parameters |
| Pages with something useful on them | Near-empty or near-identical pages |
| | Pages marked `noindex`, or blocked in `robots.txt` |
| | Logged-in pages and admin screens |

Leaving a page out doesn't hide it. Google can still find it through links. To keep a page out of search, [use `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing). To protect private data, require a login.

If you have many thin pages that say nearly the same thing, merge them into one good page and redirect the old addresses to it. A longer sitemap isn't a better one.

## Check That Google Has Read It

Submitting once and forgetting is how a sitemap goes stale. Google can keep working from an old copy while your site grows. In [Google Search Console](./google-search-console), open **Sitemaps** and compare three numbers:

| Check | Healthy | If not |
|-------|---------|--------|
| **Last read** | Recent, and after your last big batch of pages | Submit the same address again. Google [fetches it immediately](https://support.google.com/webmasters/answer/7451001) |
| **Discovered pages** | Matches the number of addresses in your file | Open the file in a browser and look for missing sections |
| **Indexed pages**, using the sitemap filter in the Page indexing report | Growing over the following weeks | Read the reasons listed there. The cause is usually the pages, not the sitemap |

Repeat this after a launch, a domain move or any large batch of new pages. Resubmitting is a hint, not a command, and crawling the listed pages can take weeks.

If Google has found your pages but not indexed them, resubmitting again won't help. Add links from pages that are already indexed, improve or merge weak pages, and check that the text is in the HTML your server sends. Google's old "ping" address for announcing sitemap changes no longer works, so remove any script that calls it.

## See Also

- [Google Search Console](./google-search-console): where to submit the sitemap and read the results
- [SEO Fundamentals for SaaS](/guides/seo-fundamentals-for-saas): the wider setup for a new product
- [Programmatic SEO](./programmatic-seo): planning large sets of pages without thin content
- [Schema Markup](./schema-markup): describing what is on a page to search engines
- [AI Crawlers and robots.txt](./ai-crawlers-robots-txt): choosing which bots can read your site
