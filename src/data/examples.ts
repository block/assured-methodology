/**
 * The worked examples: structured facts for the four end-to-end alerts, so
 * the hub, the example summary cards and the chapter examples' "previously"
 * lines read one source instead of re-telling each other.
 *
 * Examples A, B and C are threaded through the seven chapter example pages;
 * each page carries an anchor per example (#example-a, #example-b,
 * #example-c). Example D has its own page, /docs/examples/example-d/, and its
 * stops point at that page's sections.
 *
 * Rendered by ExampleFile.astro and src/content/docs/examples/index.mdx. All
 * names, hosts, addresses and identifiers are fictional (reserved domains,
 * RFC 5737 addresses). All times are UTC.
 *
 * When a chapter example changes a fact listed here, change it here in the
 * same edit; the example pages are the long form, this file is the record.
 */

import type {
  ActivityVerdict,
  AlertStatus,
  Band,
  DetectionVerdict,
  EscalationDecision,
} from "@/data/priority-matrix";
import type { PhaseKey } from "@/data/time-budgets";

export type ExampleKey = "A" | "B" | "C" | "D";

export interface ExampleStop {
  phase: PhaseKey;
  /** Where the long form lives: a chapter example anchor, or a Example D section. */
  href: string;
  /** Time on the analyst's clock when this stop ends (UTC), if the example pins it. */
  at?: string;
  /** One or two sentences: what the phase found and decided. */
  summary: string;
}

export interface ExampleFileData {
  key: ExampleKey;
  /** Anchor slug used on the chapter example pages and the hub. */
  slug: "example-a" | "example-b" | "example-c" | "example-d";
  label: `Example ${ExampleKey}`;
  title: string;
  /** One-line premise. */
  premise: string;
  /** Calendar date of the alert (UTC), ISO. */
  date: string;
  alertId: string;
  incidentId?: string;
  /** Where the alert ended: escalated to IR after Uncover and Risk, or closed at Escalation. */
  ended: string;
  verdict: {
    detection: DetectionVerdict;
    activity: ActivityVerdict;
    status: AlertStatus;
  };
  priority: {
    /** Band at Escalation. */
    band: Band;
    /** Matrix cell at Risk, as "Impact/Likelihood". */
    cell: string;
    /** How the band was reached, in one line. */
    basis: string;
    /** The clock the band ran on. */
    clock: string;
  };
  decision: {
    move: EscalationDecision;
    /** Time of Escalation (UTC), "HH:MM". */
    at: string;
    summary: string;
  };
  /** What the example teaches that the others do not. */
  teaches: string;
  /** Records the alert produced. */
  artifacts: string[];
  /** What would have changed the verdict or the outcome (hedged where it is a counterfactual). */
  turningPoints: string[];
  /** Its thread through the chapters, in phase order. */
  stops: ExampleStop[];
  /** A standalone page, if the example has one. */
  page?: string;
  /** A learner packet to work the alert cold, if one ships. */
  packet?: string;
}

const ex = (phase: PhaseKey, slug: string) => `/docs/${phase}/example/#${slug}`;

export const examples: readonly ExampleFileData[] = [
  {
    key: "A",
    slug: "example-a",
    label: "Example A",
    title: "The finance-team phishing intrusion",
    premise:
      "A fake invoice page talks a finance analyst into pasting a PowerShell download cradle into the Run dialog. Looking back over the scope window shows her stolen browser session already replayed against the cloud finance reporting platform and a second finance user already compromised.",
    date: "2026-03-03",
    alertId: "ALERT-2026-0303-0191",
    incidentId: "INC-2026-0303-001",
    ended: "Escalated to IR after Uncover and Risk",
    verdict: {
      detection: "true positive",
      activity: "malicious",
      status: "escalated",
    },
    priority: {
      band: "P1",
      cell: "High/High",
      basis:
        "Escalation tripwire: criterion 1 confirmed in Uncover at 09:24; criteria 2 and 3 confirmed at 09:26",
      clock:
        "P1: page immediately. Declared at 09:30, 6 minutes after the tripwire was met",
    },
    decision: {
      move: "escalate",
      at: "09:30",
      summary:
        "Escalate to IR as a P1: page, warm handoff on IR's bridge, preservation, then reversible containment. The decision came 6 minutes after criterion 1 was confirmed.",
    },
    teaches:
      "Look back over the window, not forward: the scope window already held a session theft, a replay and a second compromised user. Once a criterion is confirmed, go straight to Risk and escalate.",
    artifacts: [
      "Nine-section handoff packet to IR (complete 10:15)",
      "Event report, linked to IR's report",
      "Detection-gap feedback: the rule's network leg read only the web proxy",
    ],
    turningPoints: [
      "A rule leg that also read EDR network events would likely have fired for the second finance user's laptop at 08:53, 18 minutes before dlin's alert, instead of missing it because that laptop was off the corporate network.",
      "Detections on a non-browser process reading the browser's cookie store, and on an existing session used from a hosting-provider address, would likely have raised the 09:13 theft and the 09:19 replay as alerts of their own instead of leaving them to the look-back.",
      "The replay found at 09:26 added criteria 2 and 3. It was not the trigger: the trigger was already met at 09:24.",
    ],
    stops: [
      {
        phase: "alert",
        href: ex("alert", "example-a"),
        at: "09:16",
        summary:
          "The rule, the explorer-to-PowerShell chain, the decoded download cradle and the four-day-old domain are read and understood. Alert never escalates.",
      },
      {
        phase: "subject",
        href: ex("subject", "example-a"),
        at: "09:19",
        summary:
          "dlin is a finance analyst on a managed finance laptop, with a federated identity into the cloud finance reporting platform. PowerShell is not part of the role.",
      },
      {
        phase: "scope",
        href: ex("scope", "example-a"),
        at: "09:22",
        summary:
          "The questions to answer (did the chain run and what did it reach, who else received the email), a 72-hour window looking back from the alert, and the sources: EDR, the proxy, the identity provider, the mail gateway and the platform's authentication log.",
      },
      {
        phase: "uncover",
        href: ex("uncover", "example-a"),
        at: "09:26",
        summary:
          "09:24: EDR confirms the chain ran and the beacon is live, so criterion 1 is met. By 09:26 the same look-back has shown the 09:13 cookie read, the 09:19 replay from 198.51.100.23 and a second finance user's chain at 08:53, which raised no alert on an off-network laptop. Criteria 2 and 3 are confirmed.",
      },
      {
        phase: "risk",
        href: ex("risk", "example-a"),
        at: "09:27",
        summary:
          "High/High, P1, confidence High. The criteria made it P1 at 09:24. Recommends: escalate now, preserve first, then reversible containment.",
      },
      {
        phase: "escalation",
        href: ex("escalation", "example-a"),
        at: "09:30",
        summary:
          "Escalate to IR. Paged at 09:31, acknowledged at 09:33, preservation 09:34 to 09:37, hosts isolated 09:38, sessions revoked and sign-in blocked 09:39, lure purged from the mailboxes with IR's approval at 09:40.",
      },
      {
        phase: "documentation",
        href: ex("documentation", "example-a"),
        summary:
          "The handoff packet is complete at 10:15. The triage-side event report is finalized and linked to IR's report; the detection gap goes to detection engineering.",
      },
    ],
  },
  {
    key: "B",
    slug: "example-b",
    label: "Example B",
    title: "The Cursor IDE Empire-pattern alert",
    premise:
      "An EDR behavioral rule first written for an Empire-family agent fires when the Cursor IDE's extension host opens encrypted connections from a developer's managed macOS laptop.",
    date: "2026-03-11",
    alertId: "ALERT-20260311-017",
    ended: "Closed at Escalation after the full ASSURED pass",
    verdict: {
      detection: "true positive",
      activity: "authorized (benign true positive)",
      status: "closed",
    },
    priority: {
      band: "P3",
      cell: "High/Low",
      basis:
        "Matrix cell: High impact (SSH keys reach the build environment), Low likelihood, High confidence",
      clock:
        "P3 on the high-impact clock: a four-hour forward watch, 14:03 to 18:03, as the named re-score trigger",
    },
    decision: {
      move: "close",
      at: "18:08",
      summary:
        "Documented close after the forward watch came back clean, through the five-item closure check. The SOC manager approved the High-impact close at 18:10.",
    },
    teaches:
      "The benign true positive: a correct detection of authorized activity, closed durably and fixed on the context side, not by loosening the rule.",
    artifacts: [
      "Event report under the decision header, with known-good indicators",
      "Tuning request to detection engineering: alert enrichment (extension ID, child command line, destination set) and a scoped, expiring exception keyed to the Cursor build, the extension ID and the destination set",
    ],
    turningPoints: [
      "A helper child running code from outside the app bundle, or an extension not on the approved list, or a new MCP server configuration, or an agent command with no matching user prompt.",
      "A destination outside the vendor allowlist, or a Cursor binary with a signature that is not Anysphere's.",
      "Reads of credential paths, or LaunchAgent, LaunchDaemon or login-item writes, or the same behavior on a non-developer host.",
    ],
    stops: [
      {
        phase: "alert",
        href: ex("alert", "example-b"),
        at: "14:08",
        summary:
          "The rule's history, a signed and notarized chain, allowlisted destinations and a child script inside the app bundle are read. Nothing in the alert closes it, so it moves on.",
      },
      {
        phase: "subject",
        href: ex("subject", "example-b"),
        at: "14:22",
        summary:
          "A frontend engineer on a managed macOS developer workstation. The user's SSH reach into the build environment sets the asset's criticality.",
      },
      {
        phase: "scope",
        href: ex("scope", "example-b"),
        at: "14:30",
        summary:
          "A narrow plan: one extension-layer check, a count-only fleet query, and the four-hour forward watch that becomes the P3 trigger.",
      },
      {
        phase: "uncover",
        href: ex("uncover", "example-b"),
        at: "15:02",
        summary:
          "Extension, MCP and workspace-task inventory clean, and the agent's commands trace to the user's prompt; eleven peer Macs on the same build show the same behavior. Verdict ready at High confidence.",
      },
      {
        phase: "risk",
        href: ex("risk", "example-b"),
        at: "15:10",
        summary:
          "High impact, Low likelihood, High confidence: High/Low, P3 on the high-impact clock. Recommends: keep working to the forward watch, then close if clean.",
      },
      {
        phase: "escalation",
        href: ex("escalation", "example-b"),
        at: "18:08",
        summary:
          "15:11: the P3 hold is recorded. 18:05: the watch is clean and the cell unchanged. 18:08: documented close; no containment, so no handoff packet.",
      },
      {
        phase: "documentation",
        href: ex("documentation", "example-b"),
        summary:
          "The event report is finalized; the tuning request goes to detection engineering, and the rule logic stays unchanged.",
      },
    ],
  },
  {
    key: "C",
    slug: "example-c",
    label: "Example C",
    title: "The replayed session on the mail tenant",
    premise:
      "An adversary-in-the-middle phishing kit captures a customer-success lead's session cookie; the session is replayed from a VPS to hide payment mail with an inbox rule and to consent a mail-reading OAuth app.",
    date: "2026-03-12",
    alertId: "ALERT-20260312-022",
    ended: "Escalated to IR after Uncover and Risk",
    verdict: {
      detection: "true positive",
      activity: "malicious",
      status: "escalated",
    },
    priority: {
      band: "P1",
      cell: "High/High",
      basis:
        "Escalation tripwire: criterion 1 confirmed in Uncover at 09:20; high-impact and exfiltration criteria confirmed at 10:08",
      clock:
        "P1: paged at 09:22, IR acknowledged at 09:28, inside the 15-minute fallback",
    },
    decision: {
      move: "escalate",
      at: "09:22",
      summary:
        "Escalate on the escalation tripwire: Uncover confirmed criterion 1 and stopped, Risk recorded P1 at once, and IR was paged. Preserve, contain reversibly and verify, then the IR-approved resets. Initial packet at 09:28, complete packet at 10:24.",
    },
    teaches:
      "Ordered identity containment: preserve, contain reversibly, verify, then the approved non-reversible steps.",
    artifacts: [
      "Initial packet at the warm handoff (09:28) and the complete nine-section packet (10:24)",
      "Item-level message list to compliance (10:22)",
      "Event report, linked to IR's incident",
    ],
    turningPoints: [
      "An alert on an MFA-satisfied sign-in from a hosting network within two minutes of a recorded link click would have fired at 08:53, ten minutes before the replay.",
      "A standalone alert on a session re-presented from a new network with no authentication ceremony would have paged at 09:03; a consent-grant alert for unverified publishers would have fired at 09:09.",
      "The control gaps go to IR's recommendations: push MFA that is not phishing-resistant, no token protection or compliant-device requirement, and user consent open to unverified publishers.",
    ],
    stops: [
      {
        phase: "alert",
        href: ex("alert", "example-c"),
        at: "09:16",
        summary:
          "A two-signal rule (an IdP risk event and a new inbox rule, joined on the account and the session) is read. Strong signals are noted, and Alert does not escalate.",
      },
      {
        phase: "subject",
        href: ex("subject", "example-c"),
        at: "09:17",
        summary:
          "rvega is a customer-success lead with delegate rights on the shared billing mailbox. The account lives in the mail tenant, and no device is in the alert.",
      },
      {
        phase: "scope",
        href: ex("scope", "example-c"),
        at: "09:18",
        summary:
          "A short plan in identity terms: how session S2 was issued and what it did, from 08:00 today, in the IdP sign-in log and the tenant audit log.",
      },
      {
        phase: "uncover",
        href: ex("uncover", "example-c"),
        at: "09:20",
        summary:
          "The sign-in log shows a session minted through a hosting address 56 seconds after the click, then replayed from a VPS: criterion 1 is confirmed, and Uncover stops widening. The remaining work runs under IR: about 1,800 messages read by the app, billing threads included, and two payment searches; high-impact and exfiltration criteria confirmed and sent to IR at 10:08.",
      },
      {
        phase: "risk",
        href: ex("risk", "example-c"),
        at: "09:21",
        summary:
          "High/High, P1 by criterion, recorded in minutes. The record is completed at 10:20 with the app's reads and recommends app blocking, consent restricted to verified publishers, and phishing-resistant MFA.",
      },
      {
        phase: "escalation",
        href: ex("escalation", "example-c"),
        at: "09:22",
        summary:
          "Escalate to IR at 09:22, 7 minutes after the alert. Records the two packet passes, the ordered containment and the communication record, kept off the compromised mail tenant.",
      },
      {
        phase: "documentation",
        href: ex("documentation", "example-c"),
        summary:
          "The triage-side record closes and links to IR's open incident; compliance works from the message list.",
      },
    ],
  },
  {
    key: "D",
    slug: "example-d",
    label: "Example D",
    title: "The burst that never happened",
    premise:
      "A seven-hour identity-log backlog arrives in 54 seconds and fires a password-burst rule; under the data error sits one real, unexplained sign-in attempt that carried the user's current password.",
    date: "2026-09-23",
    alertId: "ALERT-2026-0923-0117",
    ended: "Closed at Escalation after the full ASSURED pass",
    verdict: {
      detection: "false positive (data)",
      activity: "undetermined",
      status: "closed",
    },
    priority: {
      band: "P4",
      cell: "Medium/Low",
      basis:
        "P2 on the first scoring (09:40), handed back by Tier 2 (10:27), P3 on named triggers (10:41), P4 on re-score (18:06)",
      clock:
        "P3: re-score within 24 hours on named triggers, then P4: documented close within the queue SLA",
    },
    decision: {
      move: "close",
      at: "18:20",
      summary:
        "Documented close with the activity verdict still undetermined: gaps named, the exposure removed (password changed), reopen triggers written.",
    },
    teaches:
      "The data false positive, the open P3, the handback, and a close on an undetermined verdict.",
    artifacts: [
      "Alert report with the hypothesis ledger and both priority changes",
      "Tier 2 handback receipt and the shift-handover line",
      "Tuning request DE-0418 (parser fix and connector-lag alert)",
    ],
    turningPoints: [
      "The phone's blocked refreshes coming from 203.0.113.163 would have put her phone and the 05:46 device on one network: benign-confirmed by mid-morning, without the P3.",
      'A plain "no, I didn\'t try to sign in anywhere" would have made likelihood High on evidence: Medium/High, P2, escalate within 4 hours, with the password change first.',
      "An approved push, a second password success or an MFA method added from a new address would have confirmed criterion 1 in Uncover, and the escalation tripwire would have made the alert P1.",
    ],
    page: "/docs/examples/example-d/",
    packet: "/templates/exercise-example-d.md",
    stops: [
      {
        phase: "alert",
        href: "/docs/examples/example-d/#alert-an-arrival-not-a-burst",
        at: "08:19",
        summary:
          "Event time against ingest time shows an arrival, not a burst: false positive (data) at High confidence. The activity question stays open.",
      },
      {
        phase: "subject",
        href: "/docs/examples/example-d/#subject-and-scope-one-sweep",
        summary:
          "Who she is and what she can reach: a facilities planner with no admin roles and no regulated data.",
      },
      {
        phase: "scope",
        href: "/docs/examples/example-d/#subject-and-scope-one-sweep",
        summary:
          "One identity, one indicator, a 24-hour forward watch, and a written boundary on evidence quality: every identity rule was blind, then mistimed, overnight.",
      },
      {
        phase: "uncover",
        href: "/docs/examples/example-d/#uncover-the-one-question",
        summary:
          "Three strands in the sign-in log: her phone blocked by policy, her laptop's normal success, and three attempts from a new hosting address, the third with her current password. Who typed it at 05:48? The ledger keeps two hypotheses open; the user is unreachable until evening.",
      },
      {
        phase: "risk",
        href: "/docs/examples/example-d/#risk-second-pass-p3-on-named-triggers",
        at: "10:41",
        summary:
          "First pass read missing evidence as High (P2). After the handback: Medium/Medium, confidence Low, P3 on three named triggers.",
      },
      {
        phase: "escalation",
        href: "/docs/examples/example-d/#escalation-a-documented-close-undetermined",
        at: "18:20",
        summary:
          "The P2 escalation comes back with a reason; at 18:06 the re-score reads Medium/Low, P4, and the alert closes undetermined through the closure check.",
      },
      {
        phase: "documentation",
        href: "/docs/examples/example-d/#documentation-what-one-false-positive-found",
        summary:
          "The pipeline fix, the connector-lag alert, the re-run of the blind window, and the handback counted by reason in the monthly report.",
      },
    ],
  },
];

export const exampleByKey = (key: ExampleKey): ExampleFileData => {
  const found = examples.find((e) => e.key === key);
  if (!found) throw new Error(`examples: no example ${key}`);
  return found;
};

/** The stop for one example in one phase, for "previously" lines on chapter pages. */
export const exampleStop = (
  key: ExampleKey,
  phase: PhaseKey,
): ExampleStop | undefined =>
  exampleByKey(key).stops.find((s) => s.phase === phase);

/** Hub anchor for an example on /docs/examples/. */
export const exampleHubHref = (key: ExampleKey): string =>
  `/docs/examples/#${exampleByKey(key).slug}`;
