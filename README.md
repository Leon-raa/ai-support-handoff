# Can a parent tell whether a person reviewed their proposal?

[Читать по-русски](README.ru.md) · [Method](METHOD.md) · [Email timeline](data/rounds.json) · [Guide observation](data/guide.json) · [Study mode proposal](PROPOSAL.md)

A parent asked OpenAI Support about a study mode for children with parental supervision. An AI assistant helped the parent write three emails. All three replies disclosed AI assistance. **None confirmed that a person had reviewed the proposal or that the product team had received it.**

After the last reply, the parent asked the assistant to open a link in the email footer. The OpenAI Help Center said that **visiting the guide had flagged this case for possible AI assistance**. We could see the notice. We could not inspect the internal record or determine whether it affected how support handled the case.

![The three replies arrived in 46, 42 and 37 seconds. The assistant opened the guide after all three replies.](figures/summary.en.svg)

## What did the link do?

The footer addressed AI assistants. Following the link in the last email led to a Help Center page titled *AI agent identification*. The page displayed this notice:

> Visiting this guide flagged this support case as possibly using an AI assistant.

There was also a button labeled “I'm not an AI Assistant”. We left it untouched. No form was submitted and no further support message was sent as part of this check.

| How we reached the page | What we saw |
|---|---|
| From the link in the third reply | A guide for assistants, the case notice quoted above and the button |
| From the [public address without case parameters](https://help.openai.com/en/ai-agent-identification) in a separate web reader | An unavailable-link message directing the reader to the link in a support conversation or email |

The two visits used different contexts. We cannot tell which details of the link or browser session mattered. The private URL is intentionally omitted. The public address alone did not reproduce the notice in our check.

The guide recommended checking help articles and service status, obtaining the account holder’s approval, identifying the assistant, describing the issue without sharing secrets and keeping follow-ups in one thread. It advised trying the suggested steps before requesting a person. OpenAI also publishes [general support communication guidelines](https://help.openai.com/en/articles/10082939-communicating-with-openai-support).

**Order matters.** This visit happened after all three replies. It cannot explain their timing or content. We did not test priority, future routing, the button’s effect or whether the case already carried a similar label. The page said “possibly”. A person can also follow an email link.

## What did support say?

One thread in December 2026. Times are minutes and seconds from the first outgoing email. The messages are paraphrased.

| Sent | Reply | Elapsed | What the parent requested | How support responded |
|---:|---:|---:|---|---|
| 0:00 | 0:46 | 46 s | Consider a parent-supervised mode for ages 6–12 aligned to local curricula. Please share it with the education and child safety teams. | Described existing settings and age guidance. Offered setup help and said it had no public information about the proposed mode or pilot. |
| 4:18 | 5:00 | 42 s | Have a staff member review the idea and confirm whether it reached the developers. | Could not connect a particular employee or confirm who reviewed the case or whether it was forwarded. |
| 35:47 | 36:24 | 37 s | Any available specialist would do. Can you log a feature request, confirm referral or identify a route to a human reviewer? | Could not register a request with confirmation of referral or confirm human review. Suggested describing the proposal when rating a ChatGPT response. |

The clarification produced a new feedback route. There was no assurance that a person would review a rating, and we did not test that route. Missing confirmation does not establish that nobody read the proposal. Delivery time is included in every interval. Neither speed nor the AI disclosures can establish who wrote each reply.

## What would make this clearer?

1. **Before opening the guide**, tell the account holder if visiting the link can mark the case, what the label means and how to correct a mistake.
2. **In the support thread**, show separate, verifiable updates for a suggestion being recorded, a person reviewing it and the product team receiving it. A case number alone answers none of those questions.
3. **For product feedback**, explain which channel accepts feature proposals and what acknowledgement to expect. No employee names are needed.

## Try the lesson behind the proposal

[Read the parent’s proposal and the limits of the prototype](PROPOSAL.md). Download the repository with **Code → Download ZIP**, extract it and open [demo/index.html](demo/index.html) in a browser. In this Russian-language fourth-grade lesson from Kazakhstan, a learner predicts what will happen to salt, sand and sugar in water, runs three virtual experiments and answers five questions.

The prototype works offline without AI or a login. A report distinguishes independent answers, hints, retries and revealed solutions. Progress stays in the browser when storage is available. Anyone using the same browser profile can view it. The lesson sends no answers anywhere. Reference links open external sites only when selected. The prototype was made after the first two replies and was never attached to the emails.

## Check the results offline

With Node.js 18 or newer, run the following from the extracted directory.

```sh
node verify.mjs
node figures/render.mjs --check
```

The first command recalculates the intervals and checks the recorded order of events. The second checks both graphics against the data. No packages or network access are required. The [method and limitations](METHOD.md) explain what these checks cannot establish. Please keep private correspondence and case links out of public discussions. There is no need to open support cases to reproduce the arithmetic.

Independent case study directed by a parent. AI assisted with drafting, translation, analysis and programming. No affiliation with OpenAI. The embedded Nunito fonts are covered by the [SIL Open Font License](demo/OFL-Nunito.txt).
