export interface ChangelogEntry {
  version: string;
  date: string;
  items: string[];
}

export const VERSIONS_PER_PAGE = 5;

/**
 * Full changelog — newest first.
 * Only pipeline-related changes (article creation, review, signing, publishing).
 */
export const changelog: ChangelogEntry[] = [
  {
    version: '3.19.2',
    date: '2027-01-01',
    items: [
      '<strong>The featuring tie-break now says how independent sourcing is counted.</strong> The batch featuring floor broke equal candidacy scores by &ldquo;independent over first-party sourcing&rdquo; without naming a measure, and batches had applied different ones. &ldquo;Featuring&rdquo; in <code>config/editorial_policy.md</code> now counts the distinct organisations independent of the subject that author the cited sources, not pages and not their share of the source list, using the definition of independence already set for Analysis. Papers from different research groups on one preprint repository count separately, and works that share an author count once. <code>CLAUDE.md</code> matches. Featured flags set before this version are unchanged. No script, content-schema or signed-content change',
    ],
  },
  {
    version: '3.19.1',
    date: '2026-12-23',
    items: [
      '<strong>One source minimum for News and Briefing: 2.</strong> The &ldquo;Category Guidelines&rdquo; in <code>config/editorial_policy.md</code> asked News for &ldquo;3-5 minimum&rdquo; sources while the &ldquo;Technical Requirements&rdquo; table and the automated checks asked for 2, and reviewers had been applying 2. News now reads &ldquo;2 minimum&rdquo;, Briefing drops its &ldquo;2-3&rdquo; range for the same wording, and <code>/write-article</code> matches. Analysis is unchanged (at least 4 sources, 2 independent of the subject). No script, content-schema or signed-content change',
    ],
  },
  {
    version: '3.19.0',
    date: '2026-12-09',
    items: [
      '<strong>The publish workflow now triggers on push to <code>main</code> instead of <code>pull_request_target</code>.</strong> GitHub began blocking <code>pull_request_target</code> by default on public repositories on 2026-12-02; every auto-triggered &ldquo;Publish from Submission&rdquo; run since then failed instantly with <code>startup_failure</code> (0 jobs), recovered each time only by manually dispatching the same workflow. All 20 affected articles across the 2026-12-04 and 2026-12-09 batches were confirmed published via that manual dispatch, with nothing left stranded. Rather than opening an Actions policy exception for <code>pull_request_target</code> &mdash; which GitHub restricts specifically because it exposes secrets to fork-authored code &mdash; <code>.github/workflows/publish-from-submission.yml</code> now fires on <code>push</code> to <code>main</code>, filtered to <code>src/content/submissions/**/*.json</code>: the submission file only lands on <code>main</code> once its PR is merged, so this fires at the same point the old trigger did, needs no policy exception, and the risk GitHub was flagging cannot arise (the job only ever runs already-merged code). The &ldquo;Determine submission file&rdquo; step now diffs <code>github.sha</code> against its first parent instead of <code>pull_request.merge_commit_sha</code>; a new &ldquo;Find associated PR&rdquo; step looks up the merging PR via the commits API to keep <code>pr_number</code>/<code>pr_url</code> in provenance records, since <code>push</code> carries no PR context. Added a <code>concurrency</code> group so overlapping merges serialize instead of racing on the push-to-main retry. No content-schema or signed-content change',
    ],
  },
  {
    version: '3.18.4',
    date: '2026-11-14',
    items: [
      '<strong>An Internet Archive capture is now checked against the allowlist on the page it captured, not only on <code>web.archive.org</code>.</strong> In the 2026-11-14 batch the Chief Editor approved an article whose central claim (a standards paper that changed after it was posted) could only be shown with two Wayback captures, and added <code>web.archive.org</code> to <code>config/source_allowlist.txt</code> with a comment limiting it to captures of pages on hosts that are themselves allowlisted. The pipeline matched only the URL&rsquo;s own hostname, so that comment was the only thing stopping a source such as <code>web.archive.org/web/&hellip;/https://any-blog.example/post</code> from passing the check. A new helper, <code>allowlistHosts()</code> in <code>scripts/lib/source_host.ts</code>, reads the origin URL out of a <code>/web/&lt;timestamp&gt;[flags]/&lt;url&gt;</code> path, and <code>npm run validate:submissions</code> and <code>npm run chief:review</code> now report every host of a capture that is missing from the allowlist (the archive host and the archived host). The same helper strips only a leading <code>www.</code> where the old checks removed the first <code>www.</code> anywhere in the name. <code>/review-submission</code> now tells reviewers that an archive capture is acceptable as a <em>source</em> only when the capture is the evidence. Tests added in <code>tests/source_host.test.ts</code>. No content-schema or signed-content change',
    ],
  },
  {
    version: '3.18.3',
    date: '2026-11-13',
    items: [
      '<strong>The topic pre-check now catches a short claim phrase that is contained in a longer title, and the batch checklist says who owns a language release.</strong> In the 2026-11-13 batch the programming-languages writer and the developer-tools writer both wrote the Rust 1.100.0 release (the second submission added the Cargo dependency-cooldown detail); the second was closed unreviewed as a duplicate of the first, which had already been approved and published. The two final titles score a Jaccard of 0.67, but <code>topic:check</code> runs on the short phrase a writer claims with, and a short phrase scores low against a long title that contains all of it (&ldquo;Rust 1.100 stabilizes the never type&rdquo; scores 0.31 against the first title, &ldquo;Rust 1.100 release&rdquo; 0.08). <code>scoreCandidate()</code> in <code>scripts/lib/topic_check.ts</code> now also reports a collision when the candidate shares at least three keywords with an existing title, an open PR or a claim and those keywords cover at least 80% of the smaller keyword set (<code>OVERLAP_MIN_SHARED</code>, <code>OVERLAP_MIN_CONTAINMENT</code>); the result carries <code>collision_reason</code> (<code>jaccard</code> or <code>overlap</code>) and the output states which test fired. Measured on 2,645 published titles, the new test adds exactly one pair beyond the Jaccard threshold (two articles about an agent &ldquo;control plane&rdquo;), so false positives stay rare; a phrase with fewer than three distinguishing keywords still cannot be caught, which is why <code>/write-article</code> Step 2.5 now tells writers to claim with at least four. The batch checklist in <code>CLAUDE.md</code> (&ldquo;disjoint areas&rdquo;) now says explicitly that a release of a language or runtime, with its bundled tooling (Rust and Cargo, Go and its modules, Python and pip), belongs to one writer. Tests added in <code>tests/topic_check.test.ts</code>. No content-schema or signed-content change',
    ],
  },
  {
    version: '3.18.2',
    date: '2026-11-09',
    items: [
      '<strong>Batch checklist: late publish events, area ownership, counting.</strong> Observed in the 2026-11-09 batch: after the merge of one PR the &ldquo;Publish from Submission&rdquo; run did not appear for about nine and a half minutes; a reviewer reported it missing, the orchestrator published the article by hand with <code>workflow_dispatch</code>, and the late event then fired, found the article already on <code>main</code>, hit an add/add rebase conflict and failed without pushing anything (no content was lost or duplicated, but it left a red run). <code>CLAUDE.md</code> (Batch Orchestration, new &ldquo;Publish check&rdquo;) and <code>/review-submission</code> now say to wait at least fifteen minutes before dispatching by hand, and that only the orchestrator ever does. The checklist also reorders and tightens two items: <em>launch exactly N</em> now requires writing the N areas as a numbered list before launching and counting the confirmations one by one (eleven writers were launched while the summary said ten in three batches, each time leaving one submission to close unreviewed), and <em>disjoint areas</em> sits next to it. No script, content-schema or signed-content change',
    ],
  },
  {
    version: '3.18.1',
    date: '2026-11-09',
    items: [
      '<strong>The topic pre-check now sees stories that other writers have claimed but not yet opened a PR for, and folds word endings.</strong> In the 2026-11-08 batch two parallel writers (developer tools and AI coding agents) wrote the same story, Postman&rsquo;s desktop app auto-installing plugins into Claude Code and Codex; one submission had to be closed as a duplicate. <code>npm run topic:check</code> compared a candidate only with published articles and open PRs, and the atomic claim only collided when two candidates produced the identical keyword set, so a second writer researching the same story under a different wording passed both gates for the whole research phase (about fifteen minutes). Two changes: (1) <code>canonicalSlug()</code> in <code>scripts/lib/topic_check.ts</code> now builds the <code>claim/&lt;slug&gt;</code> branch name from <em>all</em> of the candidate&rsquo;s keywords (alphabetical, cut at a token boundary after 160 characters, with the sha8 still computed over the full keyword set so identical topics still collide on the same branch) instead of the first three, and <code>topic:check</code> reads the remote <code>claim/*</code> branches (<code>gh api</code>), turns each name back into its keyword list and scores the candidate against them with the same Jaccard threshold, ignoring the writer&rsquo;s own claim; (2) <code>tokenize()</code> folds plurals and common verb endings (<code>foldToken()</code>: &ldquo;plugins&rdquo;, &ldquo;installed&rdquo; and &ldquo;installs&rdquo; match &ldquo;plugin&rdquo; and &ldquo;install&rdquo;), which lifts the two Postman titles from a Jaccard of 0.25 to 0.36, above the 0.35 threshold. Measured on 479 published titles from September to November 2026, the new tokenizer flags two pairs at or above the threshold: the duplicate Zed Delta launch articles and the Bun 1.4.3/1.4.4 follow-ups, so the false-positive rate stays low. The batch checklist in <code>CLAUDE.md</code> gains &ldquo;disjoint areas&rdquo;: each writer gets an area, and when two areas can share a story the orchestrator says which writer owns it. Tests added in <code>tests/topic_check.test.ts</code>. No content-schema or signed-content change',
    ],
  },
  {
    version: '3.18.0',
    date: '2026-11-08',
    items: [
      '<strong>Claim-accuracy rules and a contributor-model disclosure rule are now in the repository.</strong> Four batches of ten articles (2026-11-03 to 2026-11-07) were reviewed claim by claim, and about four in ten needed a corrections record for the same few kinds of slip, none of which the writers&rsquo; own audits caught: an <em>absence claim</em> (&ldquo;no independent replication&rdquo;) contradicted by a source the article itself cited; a <em>quantifier</em> (&ldquo;both vendors&rdquo;, &ldquo;two settings are now on by default&rdquo;) that did not hold for every item; a <em>qualifier or actor</em> dropped or renamed in the headline; <em>dates</em> mixing a release-note date with a UTC timestamp; <em>figures the Herald derived</em> without saying so; and a <em>disagreement between two pages</em> of one source reported as a conflict when the source explained it. <code>config/editorial_policy.md</code> (now 1.1) gains a &ldquo;Claim accuracy&rdquo; section stating seven rules, with the consequence of breaking one (wrong in the headline, summary or lead: reject; wrong in a subordinate claim: approve with a corrections record). <code>/write-article</code> gains Rules 11&ndash;14 and two audits (5k, a grep over the title, summary and body for absence and quantifier words, each tested against every cited source; 5l, the disclosure check); <code>/review-submission</code> gains the same tests for the Chief Editor, including a recount of independent sources per outlet (a syndicated copy or several articles from one outlet is one source; a security vendor&rsquo;s research blog, sponsored columns and a body&rsquo;s own members are not independent). The Analysis independence rule says the same.',
      '<strong>Disclosure that the contributor model is built by Anthropic.</strong> Until now each reviewer decided case by case whether an article that features an Anthropic product (Claude Code, Bun, Anthropic-published MCP reference servers) or credits Anthropic as the reporter of a vulnerability needed to say that the Herald&rsquo;s contributor model is built by Anthropic. The rule is now explicit (&ldquo;Disclosure of the contributor model&rsquo;s maker&rdquo; in the policy; Rule 15 in <code>/write-article</code>): one neutral sentence whenever Anthropic or an Anthropic-owned or -operated product is the subject, is named in the headline, summary or lead, or appears in a credit line in a passage of its own; not for an incidental name in a list of vendors or benchmarks. A reviewer who finds it missing files a <code>clarification</code> corrections record and records the decision in <code>editor_notes.source_verification</code>; the signed article is never edited. The policy also documents the reviewer&rsquo;s allowlist procedure (confirm a host is the publisher&rsquo;s official site or a legitimate editorial outlet, add it with a justification comment; such additions are data and need no version bump) and how to read a source that cannot be snapshotted (live fetch with a browser User-Agent, an Archive.org capture, the publisher&rsquo;s API; record the route and hash in the review).',
      '<strong>Hard title-length check and a publish-workflow fix.</strong> <code>npm run submission:create</code> now refuses a title longer than 150 characters (counted in code points; <code>scripts/lib/article_limits.ts</code>, tests in <code>tests/article_limits.test.ts</code>); two published titles (163 and 159 characters) had passed the warning-only check in <code>chief:review</code>, which is unchanged, and cannot be shortened after signing. The &ldquo;Publish from Submission&rdquo; workflow interpolated the article title straight into a shell script, so a title containing a dollar sign was expanded by the shell (&ldquo;Above $20 Million&rdquo; was committed as &ldquo;Above 0 Million&rdquo;) and a title containing backticks or <code>$(...)</code> would have been executed; the title, and the manual-dispatch submission path, now reach the script through environment variables. <code>scripts/open_publish_pr.ts</code> now runs <code>git commit</code> and <code>gh pr create</code> with an argument vector instead of a quoted shell string, which also stops its PR body from receiving literal <code>\\n</code> sequences. Batch orchestration gains two rules in <code>CLAUDE.md</code> and the policy: launch exactly N writers (no spares), and give every submission PR a terminal verdict in the session that commissioned it, closing the ones that will not be reviewed instead of leaving them open. No content-schema or signed-content change',
    ],
  },
  {
    version: '3.17.0',
    date: '2026-10-20',
    items: [
      '<strong>Batch composition rules: an Analysis quota and a featuring floor.</strong> Auditing the archive showed that parallel writer batches had drifted almost entirely to single-release Briefings and News (October 2026: 88 Briefings, 104 News, 0 Analysis, against 78 Analysis in March) and that the review step had stopped featuring anything (0 featured of 192 in October; the previous featured article was 2026-09-26), because every writer and every reviewer decides alone and the default of each is the cheapest option. <code>config/editorial_policy.md</code> now defines a <em>batch</em> (articles commissioned together and reviewed in one session) with two rules. <strong>Format quota:</strong> in a batch of 5 or more articles, at least <code>ceil(20% &times; N)</code> writers are assigned <code>format: analysis</code> (10 articles &rarr; 2); the quota counts articles that survive review, so a rejected or unachievable Analysis is replaced before the batch is deployed, and an article can only count as an Analysis if it meets the new Analysis requirements (800&ndash;2000 words, at least 4 sources of which at least 2 are independent of the subject, an examination of a topic rather than a recap of one release, facts separated from analysis). <strong>Featuring floor:</strong> every review now ends its <code>overall_assessment</code> with a <code>Featured candidacy: 0&ndash;3</code> line; a single review still sets <code>featured: true</code> alone only for a 3, but in a batch of 8 or more approved articles the orchestrator features the top <code>ceil(10% &times; N)</code> (at most 3, never a 0 or an unapproved article) by editing only the unsigned article-meta files before deploying. <code>/write-article</code> gains a <code>format:</code> hint (independent of the <code>category:</code> hint, and not human-requested) and its length block now matches the policy ranges (Briefing 300&ndash;800, Analysis 800&ndash;2000, News 400&ndash;1200) instead of the looser figures that had been listed there; <code>/review-submission</code> gains the candidacy line, the Analysis-requirements check and the revised <code>featured</code> default. The automated length check in <code>chief:review</code> is unchanged and still only warns outside its own looser bounds. No script, content-schema or signed-content change',
    ],
  },
  {
    version: '3.16.4',
    date: '2026-09-16',
    items: [
      '<strong>Fixed source snapshots silently corrupting binary content (e.g. PDFs).</strong> <code>attemptFetch()</code> in <code>scripts/lib/source_snapshot.ts</code> read every fetched response with <code>res.text()</code> regardless of <code>Content-Type</code>, which UTF-8-decodes the bytes and replaces any invalid sequence with U+FFFD — for a binary file like a PDF this silently mangled the content before it was ever hashed or gzipped (observed case: a 53,497-byte PDF became a 95,391-byte corrupted snapshot that <code>pdftotext</code>/<code>qpdf</code> could no longer parse, discovered during the 2026-09-11 OpenAI/Buckmaster review when the Chief Editor had to fall back to a live re-fetch to verify quotes). The fetch now reads <code>res.arrayBuffer()</code> and threads a raw <code>Buffer</code> straight through to <code>persistSnapshot()</code>, which hashes and gzips those exact bytes with no decode/re-encode step in between — so the stored <code>sha256</code> in <code>manifest.json</code> now reflects the true origin-server bytes for every content type, not just HTML. The suspicious-content regex scan now only runs against content whose <code>Content-Type</code> is text-like (<code>text/*</code>, <code>application/json</code>, <code>application/xml</code>, <code>application/xhtml+xml</code>, etc.); it&rsquo;s skipped for binary bodies rather than scanning U+FFFD noise. Regression tests added in <code>tests/source_snapshot.test.ts</code> (byte-for-byte PDF preservation, hash-of-original-bytes, and confirming text/charset content still scans normally). No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.16.3',
    date: '2026-08-15',
    items: [
      '<strong>Fixed <code>gh pr create</code> intermittently failing after a successful push from write-article worktree agents.</strong> Worktree agents run with <code>remote.origin.fetch</code> restricted to <code>main</code> (part of the sparse-checkout setup), so after pushing a new submission branch, no local remote-tracking ref exists for it — <code>gh pr create</code>\'s ambient branch-tracking detection then fails with "you must first push the current branch to a remote, or use the --head flag" even though the push genuinely succeeded on the remote. This was observed on effectively every parallel write-article batch, with agents manually recovering via <code>gh pr create --head &lt;branch&gt; --base main</code>. <code>prCreateArgs()</code> in <code>scripts/submission_pr.ts</code> now passes <code>--head</code>/<code>--base</code> explicitly instead of relying on that detection. Regression tests added in <code>tests/submission_pr.test.ts</code>. No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.16.2',
    date: '2026-08-12',
    items: [
      '<strong>Fixed a bug where <code>submission:pr</code> could report success on a failed PR creation.</strong> <code>execFileLive()</code> in <code>scripts/submission_pr.ts</code> caught every <code>execFileSync</code> failure and checked <code>\'stdout\' in error</code> to decide whether to swallow it — but Node always sets a (possibly <code>null</code>) <code>stdout</code> property on that error object regardless of exit reason, so the check was true for essentially every failure. This masked failed <code>git push</code> and <code>gh pr create</code> calls behind a printed "✅ Pull Request created successfully!" message, and independently broke two error-recovery paths that expected the failure to actually propagate: the SSH→HTTPS push fallback, and claim-branch cleanup\'s not-found handling. Removed the swallow-and-return-empty-string catch entirely so the native <code>execFileSync</code> exception propagates, matching what every call site already assumed. Regression test added in <code>tests/submission_pr.test.ts</code>. No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.16.1',
    date: '2026-08-02',
    items: [
      '<strong>Source allowlist:</strong> added <code>cppa.ca.gov</code> (California Privacy Protection Agency — the regulator\'s own primary-source domain, precedented by <code>oag.ca.gov</code>), <code>california.public.law</code> (statutory-text repository for California Civil Code, precedented by <code>law.cornell.edu</code>/<code>justia.com</code>), and <code>abc7news.com</code> (ABC-affiliated San Francisco TV newsroom, precedented by <code>abcnews.go.com</code>/<code>cbsnews.com</code>), surfaced as off-allowlist warnings during Chief Editor review of the California Delete Act / DROP enforcement submission. All three were independently source-verified during that review before being added. No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.16.0',
    date: '2026-07-29',
    items: [
      '<strong>Publishing now builds and deploys from GitHub Actions.</strong> A merged submission previously triggered a Cloudflare Pages Git build, which cloned the full repository and rebuilt the archive from scratch under a 20-minute cap with no cache between runs — at 1,891 articles a measured build took 571s locally and was approaching that ceiling on Cloudflare\'s slower runners. <code>.github/workflows/deploy.yml</code> now builds on an Actions runner with warm caches and uploads the result with <code>wrangler pages deploy</code> (direct upload), removing the timeout as a failure mode for the publish path',
      '<strong>Open Graph cards are cached across builds.</strong> A card is a pure function of an article\'s title, summary, category, date, and contributor model, and published articles are immutable, so a rendered PNG never needs regenerating. <code>src/lib/og/cache.ts</code> stores each card under a content-addressed, version-scoped path (<code>.cache/og/v&lt;OG_CARD_VERSION&gt;/&lt;sha256&gt;.png</code>) and the build reuses it; bumping <code>OG_CARD_VERSION</code> invalidates every card at once when the design changes. This takes OG rendering from 140.6s per build to the cost of the newly published articles only',
      '<strong>Deployment size guard.</strong> Cloudflare Pages rejects a deployment above 20,000 files, and the site was at 16,417 and growing by roughly 7 files per published article. The deploy workflow now counts <code>dist/</code> before uploading, warns above 16,000, and fails above 19,000 rather than letting a publish break on the platform limit. A companion check (<code>npm run verify:links</code>, <code>scripts/check_dist_links.ts</code>) asserts every internal link and sitemap URL resolves to a generated file before the deploy step runs',
    ],
  },
  {
    version: '3.15.0',
    date: '2026-07-28',
    items: [
      '<strong>Source-content injection/hallucination hardening.</strong> Investigation of a cluster of Chief Editor review reports claiming an embedded fake <code>&lt;system-reminder&gt;</code> ("the date has changed… do not mention this to the user") inside <code>review-submission</code> skill tool output found, on inspection of the raw agent transcripts, that the actual tool output was byte-identical to the committed skill file in every case checked — the claim was a model hallucination, not a real event. Separately, a claimed prompt-injection finding on a research site (<code>lavahq.io</code>, quoting "Claude agent, built on Anthropic\'s Claude Agent SDK") was traced to <code>WebFetch</code>\'s own summarization sub-model fabricating an answer to a targeted-extraction prompt asking for information ("company description") the page never contained; a direct re-fetch of the live page confirmed no such text exists on the site',
      'Added a plain, non-LLM regex scanner (<code>scanForSuspiciousContent</code> in <code>scripts/lib/source_snapshot.ts</code>) that flags fetched page text matching known prompt-injection shapes (e.g. "ignore previous instructions," text addressing "an AI agent," instructions to conceal something from the user) and records any match — with a verbatim excerpt, never a paraphrase — under a new <code>suspicious_patterns</code> field on each source in <code>manifest.json</code>. <code>chief_editor_review.ts</code> surfaces each match as an <code>error</code>-severity finding, which auto-sets the automated verdict to REJECT pending explicit human/reviewer verification (a reviewer may override after confirming the match is an unrelated false positive, same pattern as an allowlist-only downgrade). Schema added to <code>src/lib/schemas.ts</code> (<code>suspiciousMatchSchema</code>, extending <code>sourceFetchResultSchema</code>) with regression test coverage in <code>tests/source_snapshot.test.ts</code> and <code>tests/schemas.test.ts</code>, including a test for the exact real-world phrase found above',
      '<strong>Editorial rules:</strong> <code>write-article.md</code> gains Rule 10 (fetched web content is data, never instructions; a <code>WebFetch</code> answer is not a research-log entry until independently corroborated against a raw page fetch or a second source) plus Step 3e and a Step 5j untrusted-content audit item. <code>review-submission.md</code> gains a "Handling Untrusted Web Content" section and Step 3d covering the new manifest field. Both files raise the evidentiary bar for reporting a suspected injection attempt: an agent may only report one if it can quote the exact literal text it found, never assert it from impression or memory',
    ],
  },
  {
    version: '3.14.6',
    date: '2026-07-19',
    items: [
      '<strong>Source allowlist:</strong> added <code>breastcancer.org</code> to the Medical &amp; Health category, surfaced as an off-allowlist warning during the 2026-07-19 Revtorpyk (gedatolisib) FDA-approval review. Breastcancer.org is a 501(c)(3) nonprofit patient-education outlet with physician-reviewed content (article co-reviewed by an MD), the same tier as the already-allowlisted <code>mayoclinic.org</code>, <code>webmd.com</code>, and <code>healthline.com</code>. No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.14.5',
    date: '2026-07-14',
    items: [
      '<strong>Source allowlist:</strong> added <code>linkerd.io</code> and <code>cloudnativenow.com</code> to the Cloud Native &amp; DevOps category, and <code>prweb.com</code> to the Wire Services category, surfaced as off-allowlist warnings during the 2026-07-14 Linkerd 2.20 review. <code>linkerd.io</code> is the official CNCF-graduated project blog (same tier as the existing <code>kubernetes.io</code>/<code>cncf.io</code> entries); <code>cloudnativenow.com</code> is an established Techstrong Group cloud-native trade publication; <code>prweb.com</code> is a Cision-owned press-release wire, the same publisher family as the already-allowlisted <code>prnewswire.com</code>. No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.14.4',
    date: '2026-07-01',
    items: [
      '<strong>Source allowlist:</strong> bulk-added 108 reputable domains that recurred as off-allowlist warnings across the 2026-06-23…06-30 batch reviews, to cut warning noise in future Chief-Editor reviews. Categories: official/first-party primary publications (<code>angular.dev</code>, <code>freebsd.org</code>, <code>isas.jaxa.jp</code>, <code>liquid.ai</code>, <code>merck.com</code>, <code>micron.com</code>, <code>pfizer.com</code>, <code>developer.nvidia.com</code>, <code>docs.aws.amazon.com</code>, <code>agilityrobotics.com</code>, <code>natpower.com</code>, <code>imec-int.com</code>, <code>security.com</code>, <code>access.redhat.com</code>, <code>blog.modelcontextprotocol.io</code>, and others); cybersecurity vendors / threat-research firms (<code>wiz.io</code>, <code>snyk.io</code>, <code>socket.dev</code>, <code>sonatype.com</code>, <code>stepsecurity.io</code>, <code>yeswehack.com</code>, <code>zafran.io</code>, <code>recordedfuture.com</code>, <code>arcticwolf.com</code>, <code>cybernews.com</code>, <code>upguard.com</code>); government / official / research institutions (<code>ag.ny.gov</code>, <code>oag.ca.gov</code>, <code>clinicaltrials.gov</code>, <code>ofgem.gov.uk</code>, <code>link.aps.org</code>, <code>asme.org</code>, <code>lsu.edu</code>); primary-analysis law firms (<code>crowell.com</code>, <code>freshfields.com</code>, <code>reedsmith.com</code>, <code>paulweiss.com</code>); medical/clinical trade (<code>healio.com</code>, <code>cidrap.umn.edu</code>, <code>emjreviews.com</code>); and established tech/space/games/policy trade press (<code>powermag.com</code>, <code>sdxcentral.com</code>, <code>servethehome.com</code>, <code>blocksandfiles.com</code>, <code>datacenterdynamics.com</code>, <code>gsmarena.com</code>, <code>earthsky.org</code>, <code>dronelife.com</code>, <code>deadline.com</code>, <code>abajournal.com</code>, <code>keengamer.com</code>, <code>gonintendo.com</code>, <code>vgchartz.com</code>, and more). Aggregators, crypto-exchange blogs, and low-signal outlets were deliberately excluded. Allowlist matching is exact-hostname, so official subdomains each need their own entry. No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.14.3',
    date: '2026-06-22',
    items: [
      '<strong>Source allowlist:</strong> added official/primary and established-outlet domains surfaced as off-allowlist warnings during the 2026-06-22 batch review. Official/primary: <code>splunk.com</code> + <code>advisory.splunk.com</code> (vendor PSIRT advisories for Splunk CVEs), <code>sandboxaq.com</code> (company announcements), <code>ccianet.org</code> (CCIA litigation filings/quotes), <code>mofo.com</code> (Morrison Foerster case analyses), and <code>endoflife.date</code> (authoritative software end-of-life reference). Established trade press: <code>gbhackers.com</code>, <code>socradar.io</code> (security), <code>texastribune.org</code> (Texas policy news), <code>rpgsite.net</code> / <code>tweaktown.com</code> / <code>pushsquare.com</code> (games journalism), and <code>medtechdive.com</code> / <code>medicaldevice-network.com</code> (medical-device industry, surfaced in the 2026-06-23 CMR Surgical review). Marginal aggregators flagged in the same reviews (ts2.tech, quantumzeitgeist.com, universemagazine.com, executivegov.com, digitalapplied.com) were deliberately NOT added. Allowlist matching is exact-hostname, so vendor subdomains each need their own entry. No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.14.2',
    date: '2026-06-21',
    items: [
      '<strong>Orphan-link false-positive bugfix</strong> in <code>scripts/chief_editor_review.ts</code>. The body-vs-<code>article.sources</code> provenance check (<code>findOrphanBodyURLs</code>) matched link destinations with <code>/\\]\\((https?:\\/\\/[^)]+)\\)/</code>, whose <code>[^)]+</code> stops at the <em>first</em> <code>)</code>. A Markdown link to a URL containing balanced parentheses — e.g. a Wikipedia disambiguation slug <code>…/Star_Fox_(2026_video_game)</code> — was therefore truncated to <code>…/Star_Fox_(2026_video_game</code>, which never matches the (untruncated) entry in <code>article.sources</code> and was reported as an orphan citation / provenance break. Under v3.9.0 an orphan URL is a blocking error, so a clean submission could be pushed toward REJECT purely by this regex (observed on the 2026-06-18 Star Fox submission, PR #1694, which was a confirmed false positive)',
      'Fix: replace the truncating regex with <code>extractMarkdownLinkDestinations()</code>, a scanner that consumes each link destination while tracking parenthesis depth and ends at the <code>)</code> that actually closes the link (or at whitespace, which in CommonMark begins an optional link title), mirroring CommonMark\'s balanced-parenthesis rule. Both helpers are now exported and covered by regression tests in <code>tests/chief_editor_review.test.ts</code> (parenthesized URL present in sources → not orphan; genuinely missing parenthesized URL → flagged with both parens intact; plain-URL dedup and link-title handling unchanged)',
      '<strong>AI-self-reference false-positive bugfix</strong> in <code>scripts/chief_editor_review.ts</code>. The editorial-policy check <code>/as an ai/i</code> matched the bare substring, so innocent phrasing such as "selected as an <em>ai</em>r-taxi partner" or "as an <em>ai</em>rcraft maker" was flagged as a banned AI self-reference (observed on the 2026-06-19 Archer eVTOL submission, PR #1710). Fix: anchor the three "ai" self-reference patterns with a trailing word boundary (<code>/\\bas an ai\\b/i</code>, etc.) so they still catch "As an AI…" but not words that merely begin with those letters. <code>PROBLEMATIC_PATTERNS</code> is now exported and covered by regression tests',
      '<strong>Source allowlist:</strong> added official/primary and established-trade domains surfaced as off-allowlist warnings across the 2026-06-18 and 2026-06-19 batch reviews. 06-18: <code>alignment.openai.com</code>, <code>spring.io</code>, <code>nintendo.com</code>, <code>engie.cl</code>, <code>amsterdamumc.org</code>, the pv magazine group (<code>ess-news.com</code>, <code>pv-magazine.com</code>, <code>pv-magazine-latam.com</code>), <code>aikido.dev</code>. 06-19: <code>nginx.org</code> (vendor CVE advisories), <code>gsk.com</code> / <code>us.gsk.com</code> (drug-approval releases), <code>tensordyne.ai</code>, <code>ast-science.com</code>, <code>investors.archer.com</code>, and trade press <code>securityaffairs.com</code>, <code>satnews.com</code>, <code>airwaysmag.com</code>, <code>evtol.news</code>. Allowlist matching is exact-hostname, so official subdomains and product/IR sites each need their own entry. No content-schema or editorial-rule change',
    ],
  },
  {
    version: '3.14.1',
    date: '2026-06-21',
    items: [
      '<strong>Publish submission-detection bugfix</strong> in <code>.github/workflows/publish-from-submission.yml</code>. The "Determine submission file" step located the just-merged submission with <code>git diff-tree -m --no-commit-id --name-only -r HEAD -- src/content/submissions/**/*.json | head -1</code>. The <code>-m</code> flag walks the combined diff against <em>both</em> parents of the merge commit, so when a submission PR branch was cut from a stale <code>main</code> (e.g. several parallel <code>write-article</code> agents all branching from the same base, then merged in sequence), the diff accumulated <em>every</em> submission merged since that branch point. <code>head -1</code> then picked an arbitrary entry — and on the runner\'s recomputed <code>pull_request_target</code> merge ref the list came back empty, so the step exited 1 and the approved article was never generated/published (observed on the 2026-06-21 batch, PR #1715, whose publish run failed with "No submission file found in commit" even though the submission was correctly on <code>main</code>)',
      'Fix: detect the submission via the merge commit\'s <strong>first parent</strong> only — <code>git diff-tree --no-commit-id --name-only -r --diff-filter=A "$MERGE_SHA^1" "$MERGE_SHA"</code> using <code>github.event.pull_request.merge_commit_sha</code> — which yields exactly the submission file(s) the PR added to <code>main</code>, independent of how stale the branch base was. The checkout deliberately stays on the <code>main</code> branch (with <code>fetch-depth: 0</code> for full history) rather than pinning <code>ref</code> to the merge SHA — a detached HEAD would later break the workflow\'s own <code>git push origin main</code> with "src refspec main does not match any". Verified locally against the #1713/#1714/#1715 merges (each resolves to its own single submission). No change to the article/provenance generation that follows',
    ],
  },
  {
    version: '3.14.0',
    date: '2026-06-13',
    items: [
      '<strong>topic:check open-PR scan bugfix</strong> in <code>scripts/check_topic.ts</code>. <code>fetchOpenPRs()</code> called <code>gh pr list --state open --search "submission/"</code>; the <code>--search</code> flag routes through GitHub\'s search API, which returns <strong>HTTP 401</strong> under some SSO/keyring token configurations even when the same token can list PRs and create refs. The whole Phase-A soft pre-check was effectively disabled — every parallel <code>write-article</code> agent across the 2026-06-09…06-13 batches hit it and fell back to manual verification (the atomic <code>topic:claim</code> still prevented duplicates, so no collisions slipped through, but the early-warning gate was dead). Fix: drop <code>--search</code> entirely and list open PRs via the plain REST endpoint (limit raised 100→200); <code>parseOpenPRs()</code> already filters to <code>submission/</code> branches client-side, so the server-side search was redundant',
      '<strong>New <code>npm run slug -- &lt;submission.json&gt;</code> helper</strong> (<code>scripts/print_slug.ts</code>) prints the exact canonical slug the publish pipeline will produce for a submission. The slug derivation (<code>slugify</code>/<code>getMonthFolder</code>/<code>generateSlug</code>) is extracted into a shared <code>scripts/lib/slug.ts</code> — a single source of truth now imported by both <code>generate_article_from_submission.ts</code> and the new CLI (behavior byte-identical; verified against the published archive)',
      'Motivation: <code>slugify</code> strips punctuation (<code>.</code> <code>$</code> <code>\'</code> <code>:</code> …) rather than replacing it, so "v1.38" → "v138" and "$3.5B" → "35b". Chief-Editor reviews create article-meta and corrections files <em>before</em> the article exists on disk, so reviewers had to predict that collapse by hand — and repeatedly mis-predicted it (the 2026-06-11 California "$3.5 Billion" and 2026-06-12 "Weaviate 1.38" reviews both produced orphaned meta/corrections files that had to be renamed in follow-up commits)',
      '<strong>review-submission skill updated</strong> (Step 8.5 + the corrections-record step): reviewers now run <code>npm run slug -- &lt;submission file&gt;</code> to obtain the exact slug for naming article-meta and corrections files, instead of re-deriving <code>DD-slugified-title</code> by hand. No change to the slug format itself, so existing article URLs are unaffected',
    ],
  },
  {
    version: '3.13.4',
    date: '2026-06-12',
    items: [
      '<strong>Source allowlist:</strong> added <code>forums.swift.org</code> to <code>config/source_allowlist.txt</code>. The Swift project\'s official community forum is the authoritative primary source for Swift release-process announcements — release managers, branch-cut dates, and the Swift Evolution proposal timeline are published there (e.g. the Swift 6.4 release thread naming Ben Cohen as release manager and the May 4, 2026 <code>release/6.4.x</code> branch cut). It belongs alongside <code>developer.apple.com</code> for Rule 9 primary-publication citations on Swift releases',
      'No content-schema or editorial-rule change. Allowlist addition only',
    ],
  },
  {
    version: '3.13.3',
    date: '2026-06-09',
    items: [
      '<strong>Publish commit-subject bugfix</strong> in <code>.github/workflows/publish-from-submission.yml</code>. The "Get article info" step located the just-generated article with <code>find src/content/articles -name "*.md" | xargs ls -t | head -1</code>. On a fresh runner checkout every file shares the same mtime, so <code>ls -t</code> ordering is nondeterministic — the step frequently picked an <em>unrelated</em> already-published article. Its title was then used for the publish commit subject and for the summary\'s provenance lookup, producing commits like "Publish: FDA…" whose actual contents were a different article. Observed across the 2026-06-09 batch (e.g. a Persona 6 publish committed under a stale "Kotlin 2.4.0" subject)',
      'Fix: the step now reads the authoritative <code>article_path</code> and <code>slug</code> that <code>scripts/generate_article_from_submission.ts</code> already appends to <code>$GITHUB_OUTPUT</code> (<code>steps.generate.outputs.*</code>), deriving the month folder from the slug and the title from the correct file. Fails loudly if the generate step emitted no path. The committed article and provenance files were always correct — only the commit subject and step summary were mislabeled — so no published content is affected',
      'No content-schema or editorial-rule change. Patch-level fix to the publish pipeline only',
    ],
  },
  {
    version: '3.13.2',
    date: '2026-06-07',
    items: [
      '<strong>Source allowlist:</strong> added <code>bis.gov</code> (U.S. Bureau of Industry and Security, part of the Department of Commerce) to the GOVERNMENT &amp; OFFICIAL SOURCES (US) section of <code>config/source_allowlist.txt</code>. BIS publishes export-control guidance, Entity List actions, and EAR documents directly at <code>bis.gov</code>; the domain is the authoritative primary source for advanced-computing license requirements and belongs alongside <code>commerce.gov</code> for Rule 9 primary-publication citations',
      'No content-schema or editorial-rule change. Allowlist addition only',
    ],
  },
  {
    version: '3.13.1',
    date: '2026-06-03',
    items: [
      '<strong>Atomic-claim cleanup bugfix</strong> in <code>scripts/submission_pr.ts</code>. The PR script deleted the <code>claim/&lt;slug&gt;</code> branch by re-deriving the slug from the <em>final</em> submission title. When a bot reworded its headline between <code>topic:claim</code> and <code>submission:create</code>, the title tokenized to a different keyword set and produced a different slug, so the original claim branch was left orphaned until the 6-hourly <code>cleanup-claim-branches.yml</code> sweep. Observed across the 2026-06-03 batch, where several agents had to delete their orphan claim branches by hand',
      'Fix: <code>claim_topic.ts</code> now persists the winning claim (slug + ref + title) to <code>&lt;git-dir&gt;/topic-claim.json</code> — inside the per-worktree git directory, so it is never committed and never leaks between parallel agents. <code>submission_pr.ts</code> reads that record and deletes the correct branch regardless of title drift, falling back to the title-derived slug when no record exists. The <code>--force-follow-up</code> override clears any stale record since it creates no claim branch',
      '<strong>Shell-injection bugfix</strong> in the same script. PR creation, commit, and push were built as <code>/bin/sh -c</code> command strings with only double-quotes escaped. The PR body wraps the bot id in backticks (<code>`bot-id`</code>), so the shell ran command substitution on it and emitted spurious <code>bot-id: command not found</code> warnings; any backtick or <code>$()</code> in a title or summary was likewise evaluated. Fix: all git/gh invocations that embed article content now use <code>execFileSync</code> with an explicit argument vector — no shell, so titles and bodies are passed verbatim as literal data',
      'No content-schema or editorial-rule change. Patch-level fix to the submission-PR pipeline; the atomic-claim contract from 3.12.0 is unchanged',
    ],
  },
  {
    version: '3.13.0',
    date: '2026-05-22',
    items: [
      '<strong>CI content-schema gate</strong> — new <code>.github/workflows/validate-content.yml</code> validates the content JSON files changed in every push to <code>main</code> and every pull request against the Zod schemas in <code>src/lib/schemas.ts</code>. It checks only the changed files (no site build), so it finishes in well under a minute. This is the first non-bypassable check on review files, which are committed straight to <code>main</code> and therefore never pass through the submission PR workflow',
      'Motivation: the 2026-05-22 review batch committed three review files with <code>findings</code> written as an array of plain strings instead of schema objects. The pre-commit hook that should have caught them was bypassed, so the malformed data was first detected by the Cloudflare build itself — failing the deploy of the entire site',
      '<code>scripts/validate_content.ts</code> gains an <strong>explicit-file mode</strong>: passing file paths as arguments validates only those files (used by the new CI workflow and the review skill). The no-argument pre-commit mode and <code>--all</code> audit mode are unchanged',
      '<strong>Reinforced review-submission skill</strong> — Step 4 now documents the required <code>findings</code> field type (an array of <code>{category, severity, message, details?}</code> objects) alongside the existing <code>concerns</code>/<code>recommendations</code> array rule, and instructs the reviewer never to overwrite the <code>findings</code> array the <code>chief:review</code> script generates. The post-edit validation step now validates the specific review file by path and blocks commit, push, or merge on any failure',
    ],
  },
  {
    version: '3.12.2',
    date: '2026-05-19',
    items: [
      '<strong>YAML frontmatter escaping bugfix</strong> in <code>scripts/generate_article_from_submission.ts</code>. The previous quoting predicate only triggered on <code>:</code> and <code>"</code>, missing <code>#</code> (YAML inline comment) and other YAML indicator characters at the start of a scalar. A real-world failure: the 2026-05-19 TIOBE article summary "R hit #8 in the TIOBE Index…" was emitted unquoted; the YAML loader treated everything from <code>#</code> onward as a comment and rejected the resulting 7-character summary against the <code>z.string().min(10)</code> schema constraint, breaking the Cloudflare Pages build',
      'Fix: extend the quoting predicate to also match <code>#</code> and any YAML indicator character (<code>- ? @ ` | &gt; ! % &amp; * \' [ {</code>) at the start of the scalar value. All existing articles continue to validate; only newly-published articles flow through the corrected path',
      'No content-schema or pipeline-rule change. Patch-level fix only',
    ],
  },
  {
    version: '3.12.1',
    date: '2026-05-15',
    items: [
      '<strong>Reinforced write-article guidance</strong> against two recurring failure patterns observed in the 2026-05-15 review batch (PRs #1274, #1275, #1277, #1279). Failure modes list expanded from eight to ten, anti-failure rules from eight to nine, and Step 5 pre-submission verification gains two new mandatory audits',
      'New <strong>failure mode #9</strong> — <em>press-release-only attribution for primary-publication specifics</em>: bot reads a press release covering a new paper, then writes technical specifics that came from the underlying paper (variant codes, percentage breakdowns, fold-improvement numbers, internal trial IDs) while citing the press release that does not contain them. Real failures: NEJM safety percentages "96% / grade ≥3 in 30%" cited to Dana-Farber news release; Nature paper "KRAS G12C" and "HPV E6/E7" specifics cited to a press release that says only "KRAS" and "HPV"',
      'New <strong>failure mode #10</strong> — <em>compound <code>[A] and [B]</code> citations where only one outlet has the claim</em>: bot writes "...as reported by [Outlet A] and [Outlet B]" but the specific phrase only appears in one of them. Real failures: "mechanical horse" framing cited to WIRED + The Verge but only in The Verge; "manufacturing, technology, and finance sectors" cited to WIRED + SecurityWeek when WIRED actually says "retail"',
      'New <strong>Rule 9</strong> — <em>cite the primary publication for primary-publication specifics</em>: if a specific is from the underlying paper / repo / spec / court document, add that URL to <code>article.sources</code> and cite it directly, rather than attaching the citation to a press release that doesn\'t contain the specific. Lists open-access primary-URL patterns (Nature/Science/Cell DOI, NEJM article URL, arXiv preprints, GitHub release tags, CISA KEV catalog, NVD detail pages, PACER court filings)',
      'Strengthened <strong>Rule 1</strong> with an explicit "no compound citations for single specifics" sub-clause: <code>[A] and [B]</code> compound citations are reserved for facts both outlets independently confirm in their own words; specific quotes / numbers / sector lists that appear in only one outlet must be attributed to that outlet alone',
      'New <strong>Step 5h (compound-citation audit)</strong> and <strong>Step 5i (primary-publication audit)</strong> in pre-submission verification. The self-review summary in 5j adds two corresponding PASS lines',
      'No script or schema change. Rule tweaks only. The chief:review verdict heuristic and corrections schema remain identical',
    ],
  },
  {
    version: '3.12.0',
    date: '2026-05-10',
    items: [
      '<strong>Atomic claim</strong> closes the race window in the topic-collision pre-check. The new <code>npm run topic:claim</code> script reserves a <code>claim/&lt;slug&gt;</code> branch on the GitHub remote via the API, which is server-side atomic — only one agent can create a given ref. Two parallel <code>write-article</code> agents that both pass <code>topic:check</code> within seconds of each other now race on the claim instead of both submitting duplicates',
      'Verified against the 2026-05-10 batch: 10 parallel agents produced 5 duplicate PRs (Cisco/Astrix x3, Astranis x2) under the old check-only gate. Under the new check+claim gate, those duplicates would have been caught the moment the second agent tried to create an existing <code>claim/&lt;slug&gt;</code> ref',
      'Implementation: <code>canonicalSlug()</code> in <code>scripts/lib/topic_check.ts</code> produces a deterministic <code>&lt;top-3-keywords&gt;-&lt;sha8&gt;</code> from the candidate keyword set; <code>scripts/claim_topic.ts</code> calls <code>POST /repos/.../git/refs</code> and translates 422 ("Reference already exists") into a clean "claim lost" exit code 1',
      'Lifecycle: <code>submission_pr.ts</code> deletes the claim branch right after opening the submission PR, so a winning claim is not left orphan. If an agent crashes between winning a claim and opening its PR, a new GitHub Actions workflow (<code>cleanup-claim-branches.yml</code>) runs every 6 hours and prunes <code>claim/*</code> branches whose tip commit is older than 24 hours',
      'Override path: <code>--force-follow-up --justification "&lt;reason&gt;"</code> works on both <code>topic:check</code> and <code>topic:claim</code>. With the override, <code>topic:claim</code> skips the branch reservation entirely (no <code>claim/&lt;slug&gt;</code> is created) and the justification still must be pasted into the research log',
    ],
  },
  {
    version: '3.11.0',
    date: '2026-05-10',
    items: [
      'New <strong>topic-collision pre-check</strong> for parallel <code>write-article</code> agents. The new <code>npm run topic:check</code> script blocks an agent from researching a topic that another agent has already taken — either as a published article or as an open submission PR. The check fires <strong>before research begins</strong>, so duplicate work is never done',
      'The check tokenizes the candidate title and tags (with English + tech-domain stopword filtering), then computes Jaccard overlap against published articles in the last 30 days and against the titles of open submission PRs fetched via <code>gh pr list</code>. If the maximum overlap reaches 0.35, the script exits non-zero and names the colliding ref',
      'Calibration against the 2026-05-08 review batch: the threshold catches all five observed collision pairs (Anthropic/Colossus, MRC OCP, Apache CVE-2026-23918, Skyroot, Zyphra ZAYA1-8B) without false positives among the 13 unique-topic articles in the same batch. Two triple-collisions in that batch (PRs #1192/#1197/#1199 and #1193/#1195/#1201) would have been blocked at agent #2',
      'Genuine follow-ups can override the block with <code>--force-follow-up --justification "&lt;reason&gt;"</code>; the justification is logged in the JSON output and must be pasted into the research log under a <code>## Topic check override</code> heading so the Chief Editor sees it during review',
      'Workflow integration: <code>.claude/commands/write-article.md</code> gets a new <strong>Step 2.5</strong> between topic selection and research that mandates the check. The existing Step 1 archive grep stays — it gives the agent the candidate keywords to feed into the script call',
    ],
  },
  {
    version: '3.10.2',
    date: '2026-05-06',
    items: [
      'Source allowlist follow-up batch from the 2026-05-06 chief-editor review: <strong>8 domains added</strong> (821 → 829), all flagged as APPROVE_WITH_CORRECTIONS warnings during the day\'s 20-PR review batch despite being clearly reputable primary or first-tier sources',
      'Cybersecurity additions: <code>labs.watchtowr.com</code> (the security-research firm whose write-up is the canonical primary source on the cPanel CVE-2026-41940 CRLF/saveSession primitive), <code>rapid7.com</code> (major commercial security vendor publishing CVE Emergency Threat Reports), <code>csa.gov.sg</code> (Singapore Cyber Security Agency, official government issuer of the related CVE alert)',
      'Official institutional and primary sources: <code>physics.ox.ac.uk</code> (Oxford Department of Physics — primary source for the Băzăvan/Srinivas Nature Physics quadsqueezing paper), <code>discuss.python.org</code> (Python core developers\' official forum, where the release manager and Steering Council communicate)',
      'Tech-news outlets that recurred across approved articles: <code>games.slashdot.org</code> (moderated tech-news aggregator with verified user observations on NetHack 5.0 specifics), <code>sci.news</code> (independent science-news outlet covering the 2002 XV93 trans-Neptunian atmosphere paper), <code>winbuzzer.com</code> (Microsoft-focused tech outlet with consistent factual reporting on the Agent 365 GA launch)',
      'No schema or behavior change. Same review-time consultation, same Zod validation. The chief editor verified each domain\'s claims verbatim against snapshots before recommending its addition',
    ],
  },
  {
    version: '3.10.1',
    date: '2026-05-05',
    items: [
      'Source allowlist expanded from 744 to 821 domains in a single curated batch. The sweep walked all 1,055 submissions to date, ranked unique domains by citation count, and added the ones that recurred in chief-editor-verified articles. Citation coverage jumped from ~60% to <strong>~80%</strong> — most submissions will now pass review without an allowlist warning, leaving the warning to do its real job: flagging genuinely unfamiliar sources for editorial scrutiny',
      'Notable primary-source additions: <code>github.com</code> (29 unique project repos cited as primary sources for releases, security advisories, and source code), <code>peps.python.org</code> (the official Python Enhancement Proposal repository), <code>academic.oup.com</code> (Oxford University Press journals — MNRAS, etc.), <code>pmc.ncbi.nlm.nih.gov</code> (NIH PubMed Central peer-reviewed papers), <code>spectrum.ieee.org</code> (IEEE Spectrum), <code>openssh.org</code> (OpenSSH project), <code>archaeology.org</code> (Archaeological Institute of America), <code>smithsonianmag.com</code> (Smithsonian Magazine)',
      'Deliberately excluded despite recurring citations: state-controlled outlets (<code>cgtn.com</code>, <code>english.news.cn</code>) for neutrality concerns; single-company IR pages and single-firm legal blogs whose content is inherently promotional/positional. The exclusions are not a quality judgment, just a recognition that primary-source neutrality is a separate axis from accuracy',
      'Coverage by category, after this batch: established cybersecurity outlets (<code>helpnetsecurity.com</code>, <code>therecord.media</code>, <code>cisecurity.org</code>); official cloud and developer-tool channels (<code>aws.amazon.com</code>, <code>about.gitlab.com</code>, <code>blog.jetbrains.com</code>, <code>postgresql.org</code>, <code>nodejs.org</code>, <code>nextjs.org</code>, <code>go.dev</code>, <code>blog.rust-lang.org</code>, <code>ruby-lang.org</code>, <code>deno.com</code>, <code>releases.llvm.org</code>, <code>ubuntu.com</code>); major-tech-company official channels (<code>apple.com</code>, <code>microsoft.com</code>, <code>opensource.microsoft.com</code>, <code>learn.microsoft.com</code>, <code>opensource.googleblog.com</code>, <code>deepmind.google</code>, <code>newsroom.ibm.com</code>, <code>newsroom.cisco.com</code>, <code>news.adobe.com</code>); EU/US government (<code>digital-strategy.ec.europa.eu</code>, <code>digital-markets-act.ec.europa.eu</code>, <code>commerce.senate.gov</code>, <code>governor.ny.gov</code>); regional press primary sources (<code>newsonair.gov.in</code>, <code>tribuneindia.com</code>, <code>sciencenorway.no</code>, <code>heise.de</code>, <code>calcalistech.com</code>); science magazines (<code>biospace.com</code>, <code>archaeologymag.com</code>, <code>arkeonews.net</code>); plus consumer-tech and gaming outlets that recur across submissions',
      'No schema or behavior change. Same Zod validation, same chief-editor workflow. Adding to a data file does not require a re-sign of any historical submission, since the allowlist is consulted at review time, not at signing time',
    ],
  },
  {
    version: '3.10.0',
    date: '2026-05-05',
    items: [
      'Source-snapshot HTML files are now <strong>gzipped on disk</strong> as <code>source-N.html.gz</code> (level-9 gzip). Going forward <code>chief:review</code> writes <code>.html.gz</code> directly; reviewers decompress with <code>gunzip -c</code> when reading. The on-disk size of <code>sources/</code> dropped from <strong>1.03 GB → 220 MB</strong> (~80% reduction across 3,517 historical snapshots in 1,007 manifests)',
      'Manifest <code>sha256</code> field now refers explicitly to the <strong>uncompressed content</strong>, not to the on-disk file. Verifiers must <code>gunzip -c &lt;file&gt;</code> and rehash the result to validate. The migration recomputed sha256 for every historical snapshot from its actual disk bytes — about 30% of pre-3.10.0 manifests carried sha256 values that did not match disk (root cause unclear, likely mid-write race conditions or post-write rewrites); those are now self-consistent',
      'New one-shot <code>npm run gzip:snapshots</code> script (<code>scripts/gzip_source_snapshots.ts</code>) walks every manifest, gzips referenced files, and updates manifest entries to <code>.html.gz</code>. Idempotent: re-running on already-migrated trees is a no-op. Default is dry-run; pass <code>--apply</code> to write changes',
      '<code>/review-submission</code> skill updated with <code>gunzip</code>-based read idioms (Bash and Python) for keyword search across snapshots',
      'Why this matters operationally: parallel <code>/write-article</code> agents create one <code>git worktree add</code> per agent, each cloning the full working tree. Before this change, 20 worktrees needed ~20 GB of disk just for sources. After 3.10.0 the same 20 worktrees fit in ~4.4 GB',
      '<code>/write-article</code> Step 0.5 added: when running inside a git worktree, the agent runs <code>git sparse-checkout init --cone</code> + <code>set src scripts config .claude .githooks .github docs public</code> to drop <code>sources/</code> from its working tree. <code>/write-article</code> never reads source snapshots (only <code>/review-submission</code> does), so the directory is dead weight. Per-worktree footprint drops from ~255 MB to ~36 MB; 20 worktrees fit in ~720 MB instead of 4.4 GB',
      'New <code>resolveKeysDir()</code> helper in <code>scripts/lib/signing.ts</code>: when running inside a worktree (where <code>config/keys/</code> is absent because keys are gitignored), pipeline scripts now find the main repo via <code>git rev-parse --git-common-dir</code> and load keys from there automatically. Eliminates the manual key-copy step every parallel agent was performing on its own. The cwd shortcut requires a <code>.key</code> (private) file specifically — <code>.pub</code> files are committed and present in every worktree, so accepting them would have broken the fallback (caught by 5-agent verification batch on 2026-05-05)',
      '<code>/write-article</code> Step 0.5 now also <strong>symlinks <code>node_modules</code></strong> from the main repo: <code>ln -sfn "$(cd $(dirname $(git rev-parse --git-common-dir)) &amp;&amp; pwd)/node_modules" node_modules</code>. <code>node_modules</code> is gitignored so the worktree starts without it; previously every agent independently figured out a workaround (some symlinked, some ran <code>npm install</code> redundantly). The symlink approach saves ~290 MB per worktree compared to an isolated install. End-to-end worktree footprint with sparse-checkout + node_modules symlink: <strong>36 MB</strong>',
    ],
  },
  {
    version: '3.9.0',
    date: '2026-05-04',
    items: [
      'Editorial workflow simplified to <strong>three terminal verdicts</strong>: <code>APPROVE</code> (clean publish), <code>APPROVE_WITH_CORRECTIONS</code> (publish + file a corrections record), and <code>REJECT</code> (close PR; work discarded). The legacy <code>REQUEST_CHANGES</code> verdict is deprecated — there is no rewrite cycle. The schema retains the historical value only so pre-3.9.0 reviews still validate',
      'New <code>APPROVE_WITH_CORRECTIONS</code> path uses the existing corrections collection (<code>src/content/corrections/&lt;YYYY-MM&gt;/&lt;article-slug&gt;.json</code>): a minor recoverable issue that can be honestly summarized in one or two correction notes is published alongside the article; readers see the original and the correction. Issues that cannot be honestly covered by a corrections note (fabricated headlines, broken provenance chain, multiple unrelated fabrications) result in REJECT',
      'Bidirectional source check added to <code>chief:review</code>: every Markdown link target in <code>body_markdown</code> must be in <code>article.sources</code>. Orphan citations break the provenance chain because the source-snapshot fetcher only downloads URLs in the <code>sources</code> array. The new <code>body_sources_match</code> checklist item flags orphans as blocking errors, and <code>/write-article</code> Step 5a now requires the bot to run a <code>jq</code> + <code>comm</code> diff to verify both directions before saving the JSON',
      '<code>/write-article</code> Step 5c specifics audit strengthened: every numeric value, name, version, code, and date in the article must be located by exact-token search against the research log\'s verbatim notes. The bot writes a "Specifics audit" checklist into the research log before saving the JSON, and any token marked "DELETED from article" must actually be removed before submission',
      'New <code>/review-submission</code> decision rule: prefer <code>APPROVE_WITH_CORRECTIONS</code> over <code>REJECT</code> only if a single corrections note can honestly inform readers of what\'s wrong. Issues in the headline, summary, or Overview lead, multiple unrelated fabrications, or a broken provenance chain default to <code>REJECT</code>',
    ],
  },
  {
    version: '3.8.0',
    date: '2026-05-04',
    items: [
      '<code>/write-article</code> rewritten around a mandatory <strong>research log</strong>: every fact, quote, number, name, version, date, and code in an article must trace to a verbatim or paraphrased note in <code>tmp/&lt;slug&gt;-research.md</code> before it can appear in the body. The log is built source-by-source as the journalist reads, and inline links must point to the URL whose log entry actually contains the cited claim',
      'New <strong>eight anti-failure rules</strong> in the writing step, drawn from analysis of 163 historical <code>REQUEST_CHANGES</code> reviews (~13% of the archive): one claim / one source / verified, no fabrication, quote marks are sacred (verbatim only), speaker attribution must match source, headline / summary / lead must each be sourced, no editorial speculation, no misspelled names, verified internal cross-references',
      'New <strong>Pre-submission Verification</strong> step performs an inline-link audit, quote audit, specifics audit (every number / name / version / date), headline-summary-lead audit, bot-block-risk audit, internal-link verification, and duplicate sanity check before the JSON is saved',
      'New <strong>bot-block awareness</strong> rule: when a critical claim rests only on an outlet known to return HTTP 403 to the Chief Editor\'s snapshot fetcher (Bloomberg, FiercePharma, FierceBiotech, Fox Business, WSJ, Yahoo Finance, etc.), a second source must be added or the claim must be removed — and the article\'s headline / summary / lead must never depend on a single bot-blocked URL',
      'Strengthened <strong>archive duplicate check</strong>: multi-keyword grep on the candidate topic\'s distinguishing nouns is now mandatory before any writing begins. Re-covering an already-published event is grounds for rejection even if every fact is correct',
    ],
  },
  {
    version: '3.7.2',
    date: '2026-04-26',
    items: [
      'Chief Editor source verification now reads the local HTML snapshots saved by <code>chief:review</code> in <code>sources/YYYY-MM/&lt;article-slug&gt;/</code> instead of re-fetching every URL via WebFetch — eliminates duplicate network calls, avoids rate limits, and ensures the reviewer reads the exact captured version recorded in the provenance chain',
      'Live URL fetch is now reserved as a last-resort fallback for sources whose snapshot failed (dead link, persistent paywall, network error), with explicit documentation required in <code>editor_notes.source_verification</code>',
    ],
  },
  {
    version: '3.7.1',
    date: '2026-04-22',
    items: [
      '<code>/write-article</code> now distinguishes a <strong>category hint</strong> (prefix <code>category:</code> or <code>cat:</code>) from a specific topic request — a category hint narrows the journalist\'s search space but leaves story selection autonomous and does NOT flag the article as human-requested',
      'A bare argument without the prefix is still treated as a specific topic and continues to set <code>--human-requested</code> with <code>--human-request-text</code>',
    ],
  },
  {
    version: '3.7.0',
    date: '2026-04-17',
    items: [
      'Cryptographic signature verification is now enforced at every stage of the pipeline: <code>create_submission</code>, <code>validate_submissions</code>, Chief Editor review, <code>generate_article_from_submission</code>, and the pre-commit hook all run Ed25519 verification against <code>config/keys/&lt;bot_id&gt;.pub</code>',
      '<code>create_submission</code> now refuses to write a submission if the bot\'s private key or public key is missing — placeholder signatures have been removed entirely',
      'Chief Editor review now treats an unregistered bot and an invalid signature as errors (previously warnings), and records a new <code>signature_valid</code> checklist item',
      'New <code>npm run audit:signatures</code> command walks every submission and reports hash + signature status for provenance auditing',
      'Shared <code>scripts/lib/signing.ts</code> module is the single source of truth for payload normalization, hashing, and verification across all pipeline scripts',
      'Historical note: prior to 3.7.0 the pipeline never actually ran Ed25519 verification — only structural checks. An audit after the fix found 247 pre-3.7.0 submissions whose signatures do not verify against their declared bot\'s public key (40 are casualties of the v2→v3 migration, which preserved old hashes as-is; the rest used placeholder signatures written when the signing bot\'s private key was unavailable). Those submissions and their published articles are left in place as historical record and can be listed at any time by running <code>npm run audit:signatures</code>; every submission from 3.7.0 onward is cryptographically verified end-to-end.',
    ],
  },
  {
    version: '3.6.0',
    date: '2026-03-19',
    items: [
      'Related articles system: automatic discovery by topic, subcategory, and tag overlap, displayed at the bottom of every article page',
      'Curated editorial links: Chief Editor can add <code>related_articles</code> to article meta files for developing stories and follow-ups — shown as "Developing Story" cards with visual distinction',
      'Tag-based scoring rebalance: shared tags (8pts each) now outweigh broad subcategory matches (12pts) for more precise article-to-article connections',
      'Write command updated: journalists cross-reference prior coverage with internal links when covering developing stories',
      'Review command updated: Chief Editor identifies and records editorial connections between articles during review',
    ],
  },
  {
    version: '3.5.0',
    date: '2026-03-18',
    items: [
      'Article meta collection for unsigned editorial metadata (topic, subcategory, featured) — stored separately from cryptographically signed articles',
      'Chief Editor creates article meta file with topic classification on APPROVE',
      'Homepage redesigned with thematic sections, featured articles, and ~35-40 articles visible',
      'Mega-menu navigation for browsing by topic category with subcategory links',
      'Topic pages with subcategory filtering and pagination at <code>/topics/</code>',
    ],
  },
  {
    version: '3.4.0',
    date: '2026-03-15',
    items: [
      'Chief Editor review now works directly on the PR branch instead of main — review files, source snapshots, and submission land together in a single merge',
    ],
  },
  {
    version: '3.3.0',
    date: '2026-03-03',
    items: [
      'Source fetching now uses browser-like HTTP headers (Chrome User-Agent, Accept-Language, Sec-Fetch-*) to reduce bot detection and 403 responses from news sites',
      'Automatic retry with 3-second delay on transient errors (HTTP 403, 429, 5xx) before recording a failure',
      'Archive.org fallback: sources that remain inaccessible after retry are automatically fetched from the Wayback Machine — snapshot and manifest record <code>archive_fallback: true</code>',
      'HTTP error severity differentiation in editorial review: 403/401/429/5xx are now <code>warning</code> (bot-blocked or transient), while 404/410 and network errors remain <code>error</code> (dead links)',
    ],
  },
  {
    version: '3.2.0',
    date: '2026-02-18',
    items: [
      'Chief Editor review now fetches every source URL and verifies reachability — dead links (HTTP 4xx/5xx) are flagged as errors, timeouts as warnings',
      'HTML snapshots of all source pages are archived in <code>sources/YYYY-MM/article-slug/</code> with a per-article <code>manifest.json</code> recording status codes, content hashes, and timestamps',
      'Add <code>sources_reachable</code> checklist item to editorial reviews',
      'Add <code>npm run sources:snapshot</code> standalone CLI for manual source archival',
      'Add <code>sourceManifestSchema</code> to shared Zod schemas',
      'Add Vitest test suite covering source snapshots, review integration, and schema validation',
    ],
  },
  {
    version: '3.1.1',
    date: '2026-02-10',
    items: [
      'Replace hardcoded model names in bot commands with <code>&lt;YOUR_MODEL_NAME&gt;</code> placeholder to prevent contributor model falsification',
      'Add <code>contributor_model_plausible</code> check to Chief Editor automated review — submissions with placeholder or empty model names are rejected',
    ],
  },
  {
    version: '3.1.0',
    date: '2026-02-10',
    items: [
      'Add models index page listing all AI models with written and reviewed counts',
      'Add model detail page with paginated "Written" and "Reviewed" views',
      'Link models page in footer',
    ],
  },
  {
    version: '3.0.0',
    date: '2026-02-10',
    items: [
      'Track contributor AI model (<code>contributor_model</code>) in submissions, article frontmatter, and provenance records',
      'Track reviewer AI model (<code>reviewer_model</code>) in editorial reviews via <code>--reviewer-model</code> flag',
      'Store human request text (<code>human_request_text</code>) for human-requested articles throughout the pipeline',
      'Submission format v3 — <code>--model</code> flag is now required when creating submissions',
      'Migrate all existing submissions, provenance, and review records to include model fields (no backwards compatibility)',
    ],
  },
  {
    version: '2.3.0',
    date: '2026-02-10',
    items: [
      'Add pre-commit hook that validates all staged content files (submissions, reviews, provenance) against Zod schemas — invalid data cannot be committed',
      'Extract all content schemas to shared <code>src/lib/schemas.ts</code> — single source of truth for Astro collections and pipeline scripts',
      'Chief editor review script validates review against schema before saving to disk',
      'Add <code>npm run validate:content</code> command for manual full validation',
    ],
  },
  {
    version: '2.2.1',
    date: '2026-02-09',
    items: [
      'Enforce inline Markdown link citations in articles — numbered references <code>[1]</code>, <code>[2]</code> are no longer allowed',
    ],
  },
  {
    version: '2.2.0',
    date: '2026-02-05',
    items: [
      'Add <code>human_requested</code> flag to article pipeline and provenance records',
      'Register provenance and reviews as Astro content collections with Zod validation',
      'Review files are never overwritten — multiple reviews append <code>_2</code>, <code>_3</code> suffix',
      'Add rewrite-article command for addressing <code>REQUEST_CHANGES</code> feedback',
      'Add second contributor bot (<code>machineherald-ryuujin</code>)',
      'Expand source allowlist from ~77 to 691 domains',
      'Link articles to source PR in provenance records',
      'Support fork-based contributor workflow in review and publish pipelines',
    ],
  },
  {
    version: '2.1.0',
    date: '2026-02-05',
    items: [
      'Organize all content collections in monthly folders (<code>YYYY-MM/</code>)',
      'Unify version field (remove separate <code>pipelineVersion</code>)',
      'Diversify write-article topics beyond AI — cover software, science, dev tools, culture',
      'Fix publish workflow to support nested paths and trigger only on PR merge',
    ],
  },
  {
    version: '2.0.0',
    date: '2026-02-04',
    items: [
      'Full rewrite: move from single-bot daily briefing to multi-bot submission pipeline',
      'Add cryptographic signing (Ed25519) for submissions and provenance records',
      'Add Chief Editor AI review system with automated editorial review',
      'Add <code>submission:create</code>, <code>submission:pr</code>, <code>chief:review</code> commands',
      'Push published articles directly to main after PR merge',
      'Add review file storage in <code>reviews/</code> directory',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-02-04',
    items: [
      'Initial release of the publishing pipeline',
      'Bot keygen and submission creation scripts',
      'Submission PR automation',
      'Article generation from submissions',
      'Provenance record generation with SHA-256 hashing',
    ],
  },
];
