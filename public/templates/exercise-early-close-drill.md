# Exercise 3: The early-close drill

<!-- ASSURED Methodology by Timothy Zilber, © Block, Inc., CC BY 4.0
     (https://creativecommons.org/licenses/by/4.0/). Reuse and adapt freely
     with attribution; note any changes you make.
     ASSURED hands-on exercise, learner packet
     (https://assured-methodology.vercel.app/docs/exercises). -->

**Closing early · timed: 5 minutes.** Set the timer before reading the
artifacts. The key, with the trap being drilled and a scoring grid, is on the
exercises page: https://assured-methodology.vercel.app/docs/exercises

All names, hosts and domains in this packet are fictional.

## Briefing

Drill date: 2026-10-06. One recurring alert, the business context you already
hold, one decision, five minutes. The decision is whether this alert closes at
Alert or moves on to Subject. The rules are on the closing-early page:
https://assured-methodology.vercel.app/docs/fast-path

You are not pulling logs or looking anything up on the host. Everything you
need is the alert and the business context below.

```
EDR alert, 02:47:10 UTC
  rule:      Possible cryptomining: sustained CPU >90% for 30m
             + persistent outbound TLS to non-allowlisted host
  host:      ci-build-14 (group: ci-build-agents)
  process:   java (bazel server) -> clang workers, CPU 96% sustained
  outbound:  cache.buildcache-vendor.example:443, persistent, 41 min
```

```
Business context: engineering wiki, "CI platform" page (reviewed 2026-09-02)
  Nightly pipeline:  01:30-04:30 UTC on the ci-build-agents group
  Build tool:        Bazel (a java server process with clang compiler
                     workers); compiling keeps CPU above 90% for the run
  Build cache:       the build tool reads and writes cached outputs at the
                     vendor's endpoint, cache.buildcache-vendor.example,
                     over a long-lived TLS connection
```

## Task

Decide whether this alert closes at Alert.

- If it does: write the close note. For each data point in the alert, give the
  value you observed and the business fact that accounts for it. State the
  verdict. Then outline the tuning request: what the exclusion is keyed to,
  who owns it, and when it is reviewed (tuning-request.md).
- If it does not: name the data point that did not match and say where the
  alert goes next.

Then, timer off: write one sentence for each of the following describing what
you would do with the alert.

1. The same alert from release-signer-2, which is not in ci-build-agents.
2. The same alert, but the top process is xmrig.
3. The destination is cache.buildcache-vendor.example.cdn-relay.example.
4. The same alert at 14:00 UTC.
5. Everything matches, but the wiki page does not exist.
