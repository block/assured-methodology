# Early-close alert set: ten alerts, one answer each

<!-- ASSURED Methodology by Timothy Zilber, © Block, Inc., CC BY 4.0
     (https://creativecommons.org/licenses/by/4.0/). Reuse and adapt freely
     with attribution; note any changes you make.
     ASSURED facilitator kit, learner sheet for Session 1
     (https://assured-methodology.vercel.app/docs/teaching/kit). The key is
     on that page. -->

**25 minutes. Work alone, in writing.** For each alert, write the earliest
phase where it can close, and one line naming the fact that decides it. The
rules are on the closing-early page:
https://assured-methodology.vercel.app/docs/fast-path

The phases are Alert, Subject, Scope, or Uncover. Write "Uncover" when the
alert cannot close before then: everything that needs logs, queries or an
answer from another person waits for Uncover.

You are not deciding whether each alert is malicious. You are deciding how
far each alert has to go before the answer is clear.

How to read each block:

- The alert and the business context are what you hold at Alert.
- The Subject line is what you would learn at Subject. Read it only if the
  alert does not close at Alert.

All names, addresses and domains on this sheet are fictional.

## 1

```
DNS alert, 05:07:22 UTC
  rule:     Query to uncategorized domain (rule-dns-uncat)
  host:     kiosk-lobby-02 (group: lobby-kiosks)
  query:    content-refresh.kiosk-vendor.example
Business context: lobby kiosks refresh their content every morning from the
  kiosk vendor's refresh domain, between 05:00 and 05:15 UTC
Subject: kiosk-lobby-02 runs a local kiosk account only, no staff sign-in
```

## 2

```
DNS alert, 14:31:09 UTC
  rule:     Query to uncategorized domain (rule-dns-uncat)
  host:     kiosk-lobby-02 (group: lobby-kiosks)
  query:    content-refresh.kiosk-vendor.example
Business context: as in alert 1
Subject: as in alert 1
```

## 3

```
EDR alert, 10:12:44 UTC
  rule:     Remote administration tool executed (rule-remote-admin)
  host:     srv-app-22
  user:     jlee
  command:  psexec.exe \\srv-app-23 -s ipconfig /all
Business context: the infrastructure team uses PsExec to run support commands
  on the application servers
Subject: jlee is a systems engineer on the infrastructure team, which
  administers the srv-app-2x servers
```

## 4

```
EDR alert, 10:44:03 UTC
  rule:     Office application spawned PowerShell (rule-office-ps)
  severity: High
  host:     lt-sales-112 (managed laptop)
  user:     bnguyen
  process:  WINWORD.EXE -> powershell.exe -NoP -EncodedCommand ...
Business context: no business workflow starts PowerShell from Word
Subject: bnguyen is a sales account manager, no administrative roles
```

## 5

```
EDR alert, Wednesday 02:15:51 UTC
  rule:     New service installed (rule-svc-install)
  host:     dc-02 (group: domain-controllers)
  service:  the EDR vendor's updater, signed by the vendor, installed by the
            monthly agent-update job
Business context: the monthly agent update runs on every managed host, domain
  controllers included, from 02:00 to 03:00 UTC on the first Wednesday of
  the month
Subject: dc-02 is a domain controller (crown-jewel)
```

## 6

```
Proxy alert, 11:20:37 UTC (Wednesday)
  rule:     Unusual outbound volume to code host (rule-proxy-codehost)
  host:     release-runner-03 (group: ci-runners)
  dest:     code-host.example:443, 340 MB out
Business context: release runners upload release bundles of 150 to 400 MB to
  the code host after each release build; releases ship on Thursdays
Subject: release-runner-03 holds the release-signing key and repository-write
  scope
```

## 7

```
SIEM alert, 09:03:12 UTC
  rule:     Service account logon from a new source host (rule-svc-newsrc)
  account:  svc-reportgen
  source:   app-rpt-05
  target:   app-rpt-01, logon type 3 (network)
Business context: app-rpt-05 is a second reporting server, added last week
  under a change ticket
Subject: svc-reportgen is the reporting platform's service account, no
  privileged roles; it has standing read access to hr-db-01 (regulated
  employee data)
```

## 8

```
Database activity alert, 16:47:30 UTC
  rule:     Bulk read outside baseline (rule-db-bulk)
  account:  dsilva
  database: cust-db-02
  query:    SELECT * FROM customers  (412,000 rows returned)
Business context: finance reports run against aggregated views, never raw
  tables
Subject: dsilva is a finance analyst, no administrative roles; cust-db-02
  holds regulated customer data
```

## 9

```
Two related alerts, same host and user, 13:05-13:09 UTC
  A. 13:05:14  rule-browser-update: unsigned helper spawned by the browser
               updater on lt-ops-207 (user mokafor)
  B. 13:08:51  rule-archive-staging: 3 password-protected archives created
               in the user's temp folder on lt-ops-207
Business context: the browser updater spawns a helper binary on every update
  cycle; no business process creates password-protected archives
Subject: mokafor is an operations coordinator, no administrative roles
```

## 10

```
EDR alert, 03:30:02 UTC
  rule:     Scheduled script from temp path (rule-task-temp)
  host:     lt-eng-090 (user tlee)
Business context: the developer toolchain updates itself nightly from a temp
  path on engineering laptops
Alert volume tonight: 41 alerts across 37 hosts, 29 of them never seen on
  this rule before; the rule normally fires 2 to 6 times a night
Subject: tlee is a software engineer, no administrative roles
```

## Your answers

| # | Earliest close (Alert / Subject / Scope / Uncover) | The fact that decides it |
| --- | --- | --- |
| 1 |  |  |
| 2 |  |  |
| 3 |  |  |
| 4 |  |  |
| 5 |  |  |
| 6 |  |  |
| 7 |  |  |
| 8 |  |  |
| 9 |  |  |
| 10 |  |  |
