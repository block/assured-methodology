# Monthly triage report

<!-- ASSURED Methodology by Timothy Zilber, © Block, Inc., CC BY 4.0
     (https://creativecommons.org/licenses/by/4.0/). Reuse and adapt freely
     with attribution; note any changes you make.
     ASSURED measuring triage
     (https://assured-methodology.vercel.app/docs/measuring-triage).
     One page, the same shape every month. Every number uses the formula,
     window and source field written down with the baseline; if a formula
     changed this month, say so in the header. Team-level only: this report
     never carries a per-analyst ranking or a per-analyst speed figure.
     Times are medians (p50) and 90th percentiles (p90), not means. Where a
     denominator is below about twenty, give the count and list the alerts. -->

## Header

- Month and team:
- Prepared by, and reviewed with (the SOC lead; IR for the receiver-judged
  metrics):
- Data window (UTC) and the record sources it was drawn from:
- Formula changes since last month ("none", or what changed and why):
- Baseline date (the Stage 2 baseline these numbers compare against):

## 1. Volume and capacity

<!-- Close point is where the alert stopped: Alert, Subject, Scope, or after
     Risk (closed or escalated). Capacity: analyst-hours demanded = alerts
     reaching a person x sum of (close-point share x median minutes for that
     close point) / 60. Analyst-hours available = analyst-shifts x productive
     hours per shift (state the assumption). -->

- Alerts received:
- Alerts worked (related alerts worked together count once), and alerts per
  group:
- Automated closes (closed by SOAR or platform automation with no analyst):
- Alerts reaching a person:
- Close-point mix of alerts closed (Alert / Subject / Scope / after Risk, and
  automated as its own line):
- Analyst-hours demanded, and the median minutes per close point used:
- Analyst-hours available, and the productive hours per shift assumed:
- Uninvestigated share (alerts closed with no disposition / alerts received):

## 2. Flow

| Measure | P1 | P2 | P3 | P4 |
| --- | --- | --- | --- | --- |
| Time to acknowledge, p50 / p90 |  |  |  |  |
| SLA-breach rate (count / alerts in band) |  |  |  |  |

| Measure | Closed at Alert | Closed at Subject or Scope | Closed after Risk |
| --- | --- | --- | --- |
| Time to verdict, p50 / p90 |  |  |  |

- Time to escalate (P1 and P2), p50 / p90:
- Every P1 this month: alert ID, first criterion confirmed (UTC), paged
  (UTC), interval, and one line on any delay:

## 3. Quality, each beside its pair

<!-- Read each row with its pair. A number without its pair is not reported. -->

| Metric | This month | Last month | Baseline | Read with | Note |
| --- | --- | --- | --- | --- | --- |
| Receipt fill rate |  |  |  | (precondition for the next two) |  |
| Escalation acceptance (yes; partially on its own line) |  |  |  | Missed incidents |  |
| Handoff rework (top packet section named) |  |  |  | Time to escalate |  |
| Handback rate by reason; de-escalation rate |  |  |  | SLA-breach rate |  |
| Reopen rate, 30 days (alerts closed last month) |  |  |  | Close-point mix, time to verdict |  |
| Close-note quality (share passing all five; weakest check; sample n) |  |  |  | Close-point mix |  |
| Verdict agreement on blind re-triage (activity verdict, band, decision; kappa; n) |  |  |  | Close-note quality |  |

## 4. Detection health (the five noisiest rules, rolling 30 days)

| Rule and version | Alerts | Precision | Actionability | Benign TP share | FP (logic) | FP (data) | Open tuning requests |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |

- Tuning cycle time, p50 (request opened to change merged):
- Exceptions past expiry (count, and the rules they sit on):

## 5. Early-close health

<!-- Closes at Alert, Subject and Scope are checked the same way as any other
     close: a second analyst re-verifies a sample. -->

- Early closes (Alert, Subject, Scope) re-verified by a second analyst
  (reversed / sampled), and the cause of each reversal:
- Re-verification coverage (rules with early closes that had a sample
  re-verified / rules with early closes):
- Rules closed at Alert more than once with no tuning request filed (rule,
  count):
- Tuning requests filed from early closes, and closed:

## 6. AI split

<!-- Unassisted = Material AI use "none". AI-assisted = the field names an
     assistant. Leave a cell blank rather than estimate it. -->

| Metric | Unassisted | AI-assisted |
| --- | --- | --- |
| Reopen rate |  |  |
| Missed incidents (count) |  |  |
| Close-note quality |  |  |
| Early-close reversal rate |  |  |

- Draft correction rate (AI-drafted sections changed materially / reviewed):
- Citation validity (claims whose evidence link resolves / claims checked):
- Regression-set false-benign rate per alert class, and the model, prompt or
  tool change that triggered the last run:

## 7. Every missed incident and every reopen

| Alert ID | What surfaced it (reopen, IR review, hunt, red team) | Which phase would have caught it | Action taken |
| --- | --- | --- | --- |
|  |  |  |  |

## 8. Work items

<!-- At least one. A review that produces no work item is a meeting, not a
     steering input. -->

| Item | Metric that produced it | Owner | Due | Status of last month's items |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
