# Tool Page SEO & Quality Checklist

Use this checklist before releasing every ToolNull tool page.

## Tool UX

- [ ] The calculator or tool is visible immediately, without requiring a long scroll.
- [ ] Inputs and results are clearly labeled and easy to understand.
- [ ] Every form input has an associated visible label or accessible name using `label`, `aria-label`, or `aria-labelledby`.
- [ ] Buttons, tabs, and interactive controls have clear accessible names and states.
- [ ] The tool can be used with keyboard navigation where applicable.
- [ ] Calculations are correct, including expected rounding, signs, formulas, and units.
- [ ] Normal inputs and important edge cases produce logically consistent results.
- [ ] The interface works well on mobile and desktop.
- [ ] The flow has no unnecessary steps or friction.
- [ ] Interactions respond quickly.

## On-page SEO

- [ ] The page has a unique, descriptive title and meta description.
- [ ] There is one clear H1, followed by a logical H2/H3 structure with no unnecessary heading-level skips.
- [ ] The slug is clean, concise, and descriptive.
- [ ] The canonical URL is present and correct.
- [ ] The content matches the tool’s primary search intent.
- [ ] Relevant tools are linked internally.
- [ ] Useful FAQs are included where appropriate.
- [ ] FAQ topics are based on genuine user intent, search-query data, or clearly relevant questions where possible.

## Semantic SEO & Topical Coverage

- [ ] Explain what the tool does and how to use it.
- [ ] Explain relevant formulas or concepts and include useful examples.
- [ ] Address major related user questions and closely related concepts naturally.
- [ ] Cover common mistakes, limitations, and edge cases where useful.
- [ ] Supporting content helps the user understand the topic instead of merely repeating keywords.
- [ ] Avoid keyword stuffing and filler content.
- [ ] Include external resources or videos only when genuinely useful.
- [ ] The calculator/tool remains the primary focus of the page; supporting content does not bury the utility.

## Technical SEO

- [ ] The page uses HTTPS and its canonical URL is consistent.
- [ ] The page is indexable and is not blocked by robots configuration.
- [ ] The page is included in the sitemap when appropriate.
- [ ] Internal links work.
- [ ] There are no obvious duplicate-content issues within the site.
- [ ] Open Graph metadata is correct.
- [ ] The page is mobile responsive.
- [ ] Production performance has been checked when appropriate using Lighthouse, Core Web Vitals, or equivalent real performance data.
- [ ] Images are optimized where applicable.
- [ ] No unnecessary client-side JavaScript is shipped.
- [ ] Shared components are reused where appropriate instead of duplicating implementation.

## Quality & Release Checks

- [ ] Test normal calculations and representative real-world examples.
- [ ] Test important edge cases such as zero values, negative values, empty inputs, large values, invalid ranges, and division-by-zero scenarios where applicable.
- [ ] Verify that calculated results, explanatory text, and displayed formulas all use the same mathematical convention.
- [ ] Test the page on mobile and desktop.
- [ ] Check accessibility of inputs and interactive controls.
- [ ] Run `npx tsc --noEmit`.
- [ ] Run the available lint command.
- [ ] Run the production build.
- [ ] Check the sitemap and internal links.
- [ ] Verify metadata, including the canonical URL and Open Graph tags.
- [ ] Manually verify the deployed page.
- [ ] Record anything that still requires external tools or human review instead of assuming it passes.
