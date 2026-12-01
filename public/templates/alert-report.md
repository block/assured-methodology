# Alert report

<!-- ASSURED Methodology by Timothy Zilber, © Block, Inc., CC BY 4.0
     (https://creativecommons.org/licenses/by/4.0/). Reuse and adapt freely
     with attribution; note any changes you make.
     ASSURED documentation: the record of one alert, short by design, and
     the close record when the alert does not escalate
     (https://assured-methodology.vercel.app/docs/documentation/templates).
     Alert, Subject and Scope are mental steps: write down only what the
     alert does not already say. Most of this report is written at the end,
     in Escalation, where the decision is made. When the alert escalates, the
     escalation handoff packet (handoff-packet.md) carries the detail. Add
     the phishing or identity variant sections under Uncover when the event
     type fits. Fields marked (optional) can be left out when they do not
     apply. -->

## Alert

<!-- What the alert looks for and why it fired. The raw alert already holds
     most of this, so do not copy it here. A close at Alert is a false
     positive: the activity is expected for this business, and a tuning
     request (tuning-request.md) goes to detection engineering. -->

- Title:
- Alert ID (every related alert ID, when several are worked together):
- Reopens alert (optional: the ID of the earlier closed alert):
- Related incident ID (optional: only if the alert escalated and an incident was declared):
- Analyst:
- Detected (UTC):
- Detection source and rule (tool or control, rule name, ID and version):
- Intake channel (detection / user report / external notification / bug-bounty report / hunt finding / provider escalation / internal referral):
- What the rule looks for, and why it fired:
- Decoded or looked up (optional: anything decoded, deobfuscated or looked up that the alert did not state):
- Material AI use (assistant and version, and which sections began as AI drafts; "none" if unassisted):

## Subject

<!-- Who or what the alert is about, in a line or two. -->

- Who or what, and the asset's criticality (user or service account, role, what the account or host is, owner, criticality):

## Scope

<!-- The short plan, a few lines. It keeps the investigation inside its
     boundary. Skip it when the alert closed at Alert or Subject. -->

- Questions to answer:
- Time window, sources and tools:

## Uncover

<!-- One row per finding, with the source and query (or artifact ID) behind
     it, so the next analyst can re-run it. Defang indicators in prose.
     Record negative findings with what was examined. -->

| Finding | Source and query (evidence) |
| --- | --- |
|  |  |

- ATT&CK techniques, if mapped (optional, with the ATT&CK version, e.g. Enterprise v19):

## Risk

<!-- Impact is the higher of asset criticality and business impact.
     Likelihood is how probable it is that the activity is malicious or
     unauthorized; confidence is your analytic confidence in that judgment.
     Unexamined evidence means low confidence, not low likelihood. -->

- Impact (H/M/L):
- Likelihood (H/M/L):
- Confidence in the likelihood judgment (high / medium / low):
- Matrix cell (impact / likelihood) and priority (P1-P4):
- Recommended move (close, escalate, or keep working to a named re-score trigger):

## Escalation and final disposition

<!-- Escalation decides. Escalate if a criterion is confirmed or the matrix
     places the alert at P1 or P2. At P3, keep working to the named re-score
     trigger, then close or escalate. Close at P4. Record the cell either way.
     A criterion confirmed in Uncover makes the alert P1 whatever the cell: go
     straight to Risk and escalate immediately. An alert that closes at Alert,
     Subject or Scope skips the Risk section, and the close is recorded here.
     Two axes: detection (true positive / false positive (logic) / false
     positive (data)) and activity (malicious / policy violation / authorized
     (benign true positive) / benign-confirmed / undetermined). A correct
     detection of authorized behavior is a benign true positive, not a false
     positive. When no rule fired, the report is the detection: a report whose
     claim holds is a true positive; a misread report is a false positive
     (logic); a notice built on bad data is a false positive (data). "Attached
     to an open alert" is a status, not a verdict. -->

- Escalated: yes / no; to whom, and why (or why not):
- Decided by, at (UTC):
- Phase it closed or escalated at (Alert / Subject / Scope / Risk):
- Escalation basis, if escalated (confirmed criterion under the escalation tripwire / matrix cell at P1 or P2 / operational route such as capacity):
- Handoff packet, if escalated (link):
- Closure justification, if closed (the closure check: no criterion confirmed or suspected; the cell allows it, when Risk ran; no persistence or credential access seen; the alert's own alternatives checked clean; gaps bounded):
- Gaps, and the condition that would reopen the alert:
- Final disposition, both axes, and status (closed / escalated / attached to an open alert):
- Key times (UTC): detected / acknowledged / verdict / escalated or closed / reopened:
- Next action (tuning request, handoff, or "nothing further", with the reason):
