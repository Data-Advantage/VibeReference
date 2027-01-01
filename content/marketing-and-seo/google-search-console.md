---
title: "Google Search Console: Setup and the Reports That Matter"
description: "Google Search Console shows which searches find your site and which pages Google has indexed. How to set it up, what to check, and how to read the numbers."
lastReviewed: "2027-01-01"
---

# Google Search Console: Setup and the Reports That Matter

Google Search Console is a free tool that shows how your site does in Google Search: which searches show it, which pages get clicks, and which pages Google has left out. Set it up on launch day, because it is the only place to see this from Google's side.

## Set It Up

First choose what to track. For most products, a Domain property is the better choice.

| | [Domain property](https://support.google.com/webmasters/answer/34592) | URL-prefix property |
|---|---|---|
| Covers | Every version of your domain: `www`, subdomains, `http` and `https` | Only addresses that start with the exact text you enter |
| How you prove ownership | A DNS record | DNS record, HTML file, HTML tag and others |
| Choose it when | You control your domain's DNS | You can't edit DNS, or want one section only |

Then:

1. Add the DNS record Google gives you, and leave it there. Removing it later can end your access.
2. Open **Sitemaps** and submit your [sitemap](./sitemap), usually `https://www.example.com/sitemap.xml`.
3. Paste your home page into the search bar at the top to run URL Inspection, and confirm that Google can read it.

## Which Reports to Check

| Report | The question it answers | How often |
|--------|-------------------------|-----------|
| **Performance** | Which searches and pages bring clicks? | Weekly |
| **Page indexing** | Which pages are in Google, and why are others not? | Monthly, and after adding many pages |
| **Sitemaps** | When did Google last read the list of pages, and how many did it find? | After a launch or a big change |
| **URL Inspection** | What does Google see on this one page? | When a page is missing |
| **Core Web Vitals** | Are pages slow or jumpy for real visitors? | Monthly |
| **Manual actions** and **Security issues** | Has Google penalized or flagged the site? | When you get an email |

Older guides mention two things that are gone. The Mobile Usability report was [retired in December 2023](https://developers.google.com/search/blog/2023/04/page-experience-in-search), so use Lighthouse in Chrome to test phones. The Coverage report is now called Page indexing.

## Why a Page Isn't Indexed

Indexed means that Google has stored the page and can show it. Not every page needs to be. Redirects, duplicates and `noindex` pages are supposed to be left out. Worry when a page you care about is missing.

| What the report says | What it means | What to do |
|----------------------|---------------|------------|
| Discovered, currently not indexed | Google knows the address but hasn't visited | Link to it from pages that are already indexed, then wait |
| Crawled, currently not indexed | Google read it and chose not to keep it | Improve it, or merge it into a stronger page |
| Duplicate, or a different canonical was chosen | Google thinks another page is the main one | Point the canonical tag at the page you want |
| Excluded by `noindex` | The page asks to be left out | Remove the tag if that was a mistake |
| Blocked by `robots.txt` | Google isn't allowed to read it | Remove the rule if that was a mistake |
| Not found (404) | The page is gone | Redirect it if a close match exists. Otherwise leave it |

Filter this report by your sitemap. That hides addresses Google found elsewhere and leaves the question that matters: of the pages you want in search, how many are in?

To check one page, run URL Inspection, choose **Test live URL**, then **View tested page**. If the HTML there is nearly empty, your content loads only after JavaScript runs. Send the text from the server instead.

**Request indexing** is fine for a few important pages. It has a [daily limit and no guarantee](https://support.google.com/webmasters/answer/9012289), so use the sitemap for the rest.

## How to Read the Numbers

**Impressions can flatter you.** A page can be shown thousands of times at position 50, where nobody looks. Sort by clicks first. Then look for pages at positions 5 to 15 with plenty of impressions, because small improvements there can bring visits soonest.

**Look at the actual searches.** If the queries behind a page are ones no customer would type, its impressions aren't demand.

**Expect it to disagree with your analytics.** The two tools count different things:

| | Search Console | Web analytics |
|---|---|---|
| Counts | Clicks on Google results | Visits that load your tracking script |
| Misses | Everything that isn't Google Search | Visitors who block scripts or decline tracking |
| Best for | Searches, rankings and indexing | What people do once they arrive |

Use Search Console for anything about Google Search, and analytics for what happens next. Follow the trend in each one rather than trying to make them match.

## A Simple Routine

- **On launch day:** verify the domain, submit the sitemap and inspect the home page.
- **Each week:** open Performance and compare with the previous period. Note any page that gained or lost clicks.
- **Each month:** compare indexed pages with the number in your sitemap. Improve one page that ranks just off the top results.
- **After any big change:** resubmit the sitemap, then inspect two or three changed pages.

After you fix a reported problem and deploy it, press **Validate fix** on that issue so that Google checks again.

## See Also

- [Sitemaps](./sitemap): what to list, and how to check that Google has read it
- [SEO Fundamentals for SaaS](/guides/seo-fundamentals-for-saas): titles, structured data and content planning
- [Topic Clusters](./topic-clusters): linking related pages so that search engines find them
- [Web Analytics Providers](./web-analytics-providers): tools for what visitors do on your site
