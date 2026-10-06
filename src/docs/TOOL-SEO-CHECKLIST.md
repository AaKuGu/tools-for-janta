# Tool Page SEO & Quality Checklist

Use this checklist before releasing every ToolNull tool page.

**Check types:** **[Code]** verify in source or automated tests; **[Review]** inspect manually or use assistive technology; **[External]** verify with production data or external tools.

## Tool UX

- [ ] [Review] The calculator or tool is visible immediately, without requiring a long scroll.
- [ ] [Review] Inputs and results are clearly labeled and easy to understand.
- [ ] [Code] Every form input has an associated visible label or accessible name using `label`, `aria-label`, or `aria-labelledby`.
- [ ] [Code/Review] Buttons, tabs, and interactive controls have clear accessible names and states; keyboard navigation works where applicable.
- [ ] [Code/Test] Calculations, displayed formulas, and explanations agree on the same mathematical convention, including rounding, signs, and units.
- [ ] [Test] Normal inputs and important edge cases produce logically consistent results.
- [ ] [Review] The interface works well on mobile and desktop.
- [ ] [Review] The flow has no unnecessary steps or friction.
- [ ] [Test] Interactions respond quickly.

## On-page SEO

- [ ] [Code] The page has a unique, descriptive title and meta description.
- [ ] [Code] There is one clear H1, followed by a logical heading hierarchy without unnecessary level skips.
- [ ] [Code] The slug is clean, concise, and descriptive.
- [ ] [Code] The canonical URL is present and correct.
- [ ] [Review/External] The content matches the tool’s primary search intent.
- [ ] [Code] Relevant internal links resolve correctly.
- [ ] [Review/External] Useful FAQs are included where appropriate and reflect genuine user questions where data is available.

## Semantic SEO & Topical Coverage

- [ ] [Review] Explain what the tool does and how to use it.
- [ ] [Review/Test] Explain relevant formulas or concepts and include useful examples; check examples against the calculations.
- [ ] [Review/External] Address major related user questions and closely related concepts naturally.
- [ ] [Review] Cover common mistakes, limitations, and edge cases where useful.
- [ ] [Review] Supporting content helps users understand the topic rather than repeating keywords.
- [ ] [Review] Avoid keyword stuffing and filler content.
- [ ] [Review] Include external resources or videos only when genuinely useful.
- [ ] [Review] Keep the calculator/tool as the page’s primary focus.

## Technical SEO

- [ ] [Code/External] The page uses HTTPS and its canonical URL is consistent.
- [ ] [Code] The page is indexable and is not blocked by robots configuration.
- [ ] [Code] The page is included in the sitemap when appropriate.
- [ ] [Code/Test] Internal links work.
- [ ] [Code/External] Check for duplicate-content issues within the site and, where appropriate, externally.
- [ ] [Code] Open Graph metadata is correct.
- [ ] [Review/Test] The page is mobile responsive.
- [ ] [External] Check production performance when appropriate using Lighthouse, Core Web Vitals, or equivalent real performance data.
- [ ] [Code/Review] Images are optimized where applicable.
- [ ] [Code/Review] No unnecessary client-side JavaScript is shipped.
- [ ] [Code/Review] Reuse shared components where appropriate instead of duplicating implementation.

## Quality & Release Checks

- [ ] [Test] Test normal calculations and representative real-world examples.
- [ ] [Test] Test relevant edge cases, such as zero/negative values, empty inputs, large values, invalid ranges, and division by zero.
- [ ] [Test] Compare calculated results with displayed formulas and explanations for mathematical consistency.
- [ ] [Review/Test] Test the page on mobile and desktop.
- [ ] [Code/Review] Check accessible names and keyboard operation; use assistive technology where appropriate.
- [ ] [Code] Run `npx tsc --noEmit`, the available lint command, and the production build.
- [ ] [Code] Check the sitemap, internal links, and metadata, including canonical and Open Graph tags.
- [ ] [Review] Manually verify the deployed page.
- [ ] [External/Review] Record checks that require external tools, production data, or human judgment; do not assume they pass.
