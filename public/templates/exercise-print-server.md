# Exercise 1: The print server's new scheduled task

<!-- ASSURED Methodology by Timothy Zilber, © Block, Inc., CC BY 4.0
     (https://creativecommons.org/licenses/by/4.0/). Reuse and adapt freely
     with attribution; note any changes you make.
     ASSURED hands-on exercise, learner packet
     (https://assured-methodology.vercel.app/docs/exercises). -->

**Full arc · guided · 60-90 minutes.** Work every task in writing before you
open the answer key. The key, with the traps planted in this packet and a
scoring grid, is on the exercises page:
https://assured-methodology.vercel.app/docs/exercises

All names, addresses and domains in this packet are fictional.

## Briefing

Sunday, 03:41 UTC. You are the on-shift analyst. One alert is in the queue.

```
SIEM alert, 03:41:02 UTC
  rule:      Scheduled task created by service account (rule-4698-svc)
  severity:  Medium
  host:      prt-01 (Windows Server 2019, print services)
  event:     4698 (scheduled task created)
  task name: \Microsoft\Windows\UpdateHealth
  action:    powershell.exe -NoP -W Hidden -EncodedCommand JAB3AGMAPQBOAGUA...
  principal: svc-printmgmt
```

The authentication log and the proxy log for the host are the evidence
Uncover would pull. The packet hands them over up front:

```
Authentication log excerpt, prt-01
  03:22:17  4624  logon type 3 (network)            svc-printmgmt  from 10.20.8.114 (wkst-hr-22)
  03:24:05  4624  logon type 10 (RemoteInteractive)  svc-printmgmt  from 10.20.8.114 (wkst-hr-22)
  90-day baseline: svc-printmgmt appears on prt-01 as a service logon only;
  no interactive or RDP logons on record
```

```
Proxy log excerpt
  03:44:51  prt-01  CONNECT files-cdn-sync.example:443  allowed  bytes_out=2.1 MB
  90-day baseline: prt-01 outbound is Windows Update and print-vendor telemetry only
```

## Tasks

Work each phase in order, in writing.

1. **Alert.** State the claim the rule makes, and which detection mechanism
   this is. What is your first parsing action on the alert payload? Does
   anything in the alert itself show this activity is expected, so that it
   could close here?

2. **Subject.** The named principal is a service account. Who acted? List the
   candidate answers and the evidence that discriminates between them. Run the
   four dimensions on what you decide the subject is.

3. **Scope.** Draw the initial boundary: entities, time window, and lookback.
   Name one thing you are deliberately leaving out of scope, and the
   observation that would pull it in.

4. **Uncover.** List the sources you would pull, in order, with the question
   each answers. What are the two questions your timeline must answer before
   Risk can score this? Where does your hypothesis ledger stand: what is the
   leading hypothesis, and what is the strongest surviving alternative?
   Which of the three artifacts carries the most weight, and why?

5. **Risk.** Score impact and likelihood separately, one paragraph of
   justification each, and label your confidence in the likelihood judgment.
   What cell and priority does the matrix give, and what move does Risk
   recommend?

6. **Escalation.** Which canonical criteria are confirmed by a
   supplied artifact, and which are one query away? Close or escalate: on
   what basis, on what clock, and what would change the answer?

7. **Documentation.** Write the record's summary paragraph. Then write one
   detection-engineering feedback item this alert earns, and say which event
   it targets.

8. **Stretch: the handoff.** Fill sections 1, 5, 6 and 8 of the handoff
   packet (handoff-packet.md). In section 6, state what you deliberately did
   not do, and why.
