# When AI tools made experienced developers slower

**What a 2025 randomised trial measured and did not show, and how teams count time and rework**

IAPQB Report No. 103 · Research digest · Published 14 December 2026
International AI Practice Qualification Board (IAPQB)

## In one minute

- In METR's randomised trial in early 2025, 16 experienced open-source developers took 19% longer on real tasks with AI tools allowed. They and 88 experts had forecast savings of 24% to 39% [1, 2].
- They accepted fewer than 44% of AI generations, and 56% reported often making major changes to clean up AI code [2].
- METR now marks the result as out of date and warns against applying it widely [1, 2]. Google engineers were about 21% faster with AI on one set task in 2024, and agent code that passed tests still needed repair [3, 4].
- Before counting on AI to save time, split similar real tasks at random between working with and without AI, time each one until it is merged, and count the fixes it needs after release.

## 1. A familiar situation

A senior developer has maintained one software project for years. With an AI assistant, a first draft of each fix appears in seconds, and the work feels quicker. Prompting, waiting, and reading and tidying each suggestion do not feel like part of the task. The developer tells the team lead that AI saves about a fifth of the time. No one has timed it.

## 2. Why it happens

In METR's trial, a task was finished only when the developer expected the code to pass review, "including style, testing, and documentation requirements" [1]. Benchmarks and many lab studies use self-contained tasks scored automatically, which METR says do not capture many important capabilities [1, 2]. METR also found moderate evidence of more slowdown on types of task developers rated as familiar, and says its results are consistent with substantial speed-ups on small new projects or in unfamiliar codebases [2].

> **IAPQB view.** In the METR trial, the developers before and after the work, and 88 experts, all estimated a saving. Only the timed comparison showed the slowdown [2]. In the agent studies in 3.2, passing tests hid repair work that review against the project's standards found [4, 5]. In both, the extra cost lay in the work around the AI output, and only a measure covering the whole task showed it.

## 3. What the studies found

### 3.1 Open-source projects, early 2025: slower with AI allowed

METR, a non-profit research group, recruited 16 developers who had worked on large, mature open-source projects for five years on average. Each listed real issues of up to two hours and estimated each one's time with and without AI. A simulated coin flip then allowed or banned AI for each issue [1, 2]. With AI allowed, most used Cursor Pro with Claude 3.5 and 3.7 Sonnet. Developers recorded their screens, put each change through normal review and reported total time, including changes after review. They were paid $150 an hour, and the data cover February to June 2025 [2, 6].

Of 246 completed issues, 136 allowed AI. With AI allowed, issues took 19% longer (confidence interval 2% to 39%) [2, 6]. Developers forecast a 24% saving and afterwards estimated 20%; 34 economics and 54 machine-learning experts forecast 39% and 38% [2]. With AI allowed, recordings showed a smaller share of time spent coding and searching, and a larger share spent prompting, waiting for and reviewing AI output, or idle; about 9% went to reviewing and cleaning AI output. Time after review averaged 15 minutes per issue with AI and 9 without, not a significant difference [2]. The authors found evidence for five of 21 possible causes: over-optimism about AI, the developers' deep project knowledge, large and complex projects, low AI reliability, and unwritten knowledge the AI lacked [2].

METR says the trial gives no evidence that AI fails to speed up many or most developers, or that better use of existing tools could not help in the same setting [1, 2]. The trial was not blinded, its tasks were smaller than usual work, and heavy AI users may have declined to join [2]. METR now marks the results as out of date [1].

### 3.2 Open-source projects, 2025 and 2026: tests passed, repair still needed

In August 2025, METR reported giving an AI agent using Claude 3.7 Sonnet 18 real issues from two projects in the trial. Its code passed the maintainers' tests 38% of the time, and none of the 15 pull requests reviewed by hand could be merged as they were [4]. METR roughly estimated 42 minutes of fixing per pull request on average, and 26 minutes even when the tests passed, about a third of the maintainers' own 1.3 hours [4]. In March 2026, METR reported that maintainers of three projects in the SWE-bench Verified benchmark reviewed 296 agent-written pull requests and would not have merged roughly half of those that passed its automatic grader. The agents had no chance to respond to review [5].

### 3.3 Google, 2024: faster on one set task

In summer 2024, Google randomly assigned 96 engineers, 48 to each group, to one C++ task with or without three AI features in its code editor. They added a logging service to an unfamiliar change of ten files and 474 lines, and the task was done when all tests passed [3]. Engineers with AI averaged 96 minutes and those without 114. Adjusted for other factors, the best estimate was about 21% faster, with a wide confidence interval and no statistical significance [3]. The authors evaluated their own team's tools and did not study code quality [3].

## 4. How practitioners handle it now

**Tasks are fixed before they are assigned.** METR's developers listed and estimated each issue before the coin flip, which the authors say limits effects of AI unrelated to productivity [2]. Google gave both groups one identical task [3].

**Time runs to the finished result.** METR counted time before and after code review, and its result held when screen-recording length replaced self-reported time [2]. Google took time from the editor's activity record and required all tests to pass [3].

**Rework is counted after release.** In 2024, DORA, a Google Cloud research programme, began asking how many deployments in the past six months were unplanned fixes for bugs users saw: the rework rate [7]. It pairs rework rate with change failure rate to measure instability [8]. In that survey of nearly 3,000 professionals, a 25% rise in AI adoption went with an estimated 2.1% rise in individual productivity and a 7.2% fall in delivery stability [7].

**The method is checked again when the work changes.** In METR's late-2025 follow-up with 57 developers, time per task was unreliable for those running several AI agents at once, and 30% to 50% held back some tasks they did not want to do without AI. METR thinks developers were likely sped up more in early 2026 than in early 2025, calls its data "only very weak evidence" for the size of this increase, and is changing its design [6].

## 5. What to take from this

**For developers who use AI tools.** For the next 20 issues, write down how long each should take with and without AI, then toss a coin to decide whether to use AI, as in the METR trial [2]. Log the time until each change is merged, including fixes after review. Compare the two groups' averages with the estimates, and give the log to the team lead, who signs off any time saving used in planning.

**For engineering managers.** Before a plan counts on time saved by AI, compare one service's change lead time and deployment rework rate (unplanned fixes for problems in production, as a share of deployments) for the three months before and after the tools arrived [7, 8]. If rework rose, the head of engineering signs the plan only with the saving marked as unconfirmed.

**For people who approve spending on AI tools.** Before approving a purchase or renewal justified by saved time, ask whether tasks were split at random between AI and no AI, whether time was measured up to merged work, and whether fixes after release were counted [2, 3, 7]. If any answer is no, the budget holder signs the business case with the saving marked as an estimate.

## 6. Limits of this report

Five of the nine sources are METR's. Its trial covered 16 developers on mature projects they knew well, with early-2025 tools [2], and METR says its notes have less review than its research posts [5]. DORA's figures are survey estimates; its 2025 report says AI adoption now improves delivery throughput, a change from 2024, and still increases instability [9]. METR's blog and arXiv summary count 20 possible causes, the paper 21; one METR page gives 20% for the main result. This report follows the paper [1, 2, 6].

## References

[1] Becker, J., Rush, N., Barnes, B., & Rein, D. (10 July 2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. METR blog. https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ (page now marked "These results are out of date"; accessed 2026-11-22)

[2] Becker, J., Rush, N., Barnes, B., & Rein, D. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. arXiv:2507.09089, version 2 of 25 July 2025 (version 1: 12 July 2025). https://arxiv.org/abs/2507.09089

[3] Paradis, E., Grey, K., Madison, Q., et al. (2024). How much does AI impact development speed? An enterprise-based randomized controlled trial. arXiv:2410.12944, version 3 of 11 November 2024. https://arxiv.org/abs/2410.12944

[4] Rein, D. (13 August 2025). Research Update: Algorithmic vs. Holistic Evaluation. METR. https://metr.org/blog/2025-08-12-research-update-towards-reconciling-slowdown-with-time-horizons/

[5] Whitfill, P., Wu, C., Becker, J., & Rush, N. (10 March 2026). Many SWE-bench-Passing PRs Would Not Be Merged into Main. METR research note. https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/

[6] Becker, J., Rush, N., Cunningham, T., Rein, D., & Mahamud, K. (24 February 2026). We are Changing our Developer Productivity Experiment Design. METR. https://metr.org/blog/2026-02-24-uplift-update/

[7] DORA, Google Cloud (2024). Accelerate State of DevOps Report 2024 (report version 2024.3). https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf (report page: https://dora.dev/research/2024/dora-report/)

[8] Harvey, N. (page last updated 5 January 2026). DORA's software delivery performance metrics. DORA, Google Cloud. https://dora.dev/guides/dora-metrics/ (accessed 2026-11-22)

[9] DORA, Google Cloud (2025). State of AI-assisted Software Development 2025 (report version 2025.2). https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf (report page: https://dora.dev/research/2025/dora-report/)

## How to cite

IAPQB (2026). When AI tools made experienced developers slower: what a 2025 randomised trial measured and did not show, and how teams count time and rework. IAPQB Report No. 103. International AI Practice Qualification Board. https://iapqb.org/research/103-developers-ai-tools-trial.html

## About this report

Prepared by IAPQB. Each figure comes from the sources listed, and each source was opened and checked on 22 November 2026; anything that could not be checked was left out. AI tools were used to search and to draft, and IAPQB checked every claim against its source and is responsible for the text. IAPQB runs an AI work qualification; this report does not promote it. Corrections: contact@iapqb.org or an issue at github.com/iapqb/iapqb.github.io. Licence: CC BY 4.0.
