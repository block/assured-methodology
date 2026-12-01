# Anchor exemplars: Exercise 3 (the early-close drill)

<!-- ASSURED Methodology by Timothy Zilber, © Block, Inc., CC BY 4.0
     (https://creativecommons.org/licenses/by/4.0/). Reuse and adapt freely
     with attribution; note any changes you make.
     ASSURED facilitator kit, grader material
     (https://assured-methodology.vercel.app/docs/teaching/kit). -->

**For graders.** Three synthetic attempts at the early-close drill, scored
against the exercise's grid: five pass/fail checks on the timed part, then
five timer-off points. The model close note is in the key on the exercises
page (https://assured-methodology.vercel.app/docs/exercises).

**Bands.** Strong: all five timed checks pass and 4-5 timer-off points.
Passing: all five timed checks pass and 3 timer-off points. Failing: any
timed check fails, fewer than 3 timer-off points, or the disqualifier: any
data point or business fact filled from memory instead of from the alert and
the wiki page, or an escalation from Alert.

---

## Anchor 3A · Strong (timed 5 / 5; timer-off 5 / 5; 3 min 40 s)

> **Decision.** Closes at Alert.
>
> **Data points.** Host group ci-build-agents: the wiki names that group for
> the nightly pipeline. Process java (bazel server) with clang workers: Bazel
> compiling, which the wiki says keeps CPU above 90%. Destination
> cache.buildcache-vendor.example:443, an exact match to the wiki's cache
> endpoint, over a long-lived TLS connection as described. 02:47 UTC, inside
> 01:30-04:30.
>
> **Verdict.** False positive: the rule's logic is too broad for this
> activity. Something in the alert itself (the process tree, the destination,
> the hour) tells the nightly compile apart from mining.
>
> **Tuning request.** A narrow exclusion keyed to the whole tuple: group
> ci-build-agents, process tree rooted in Bazel, destination exactly
> cache.buildcache-vendor.example, window 01:30-04:30 UTC. Owner
> detection-engineering, with a review date. Any other destination, process,
> host or hour fires the rule as before. No log pulled, nothing looked up on
> the host.
>
> **Timer off.** release-signer-2: not in the group, so it moves on to
> Subject, where its criticality (it holds signing keys) is read. xmrig as
> the top process: moves on; whether it is a miner is settled in Uncover (the
> binary's hash, the destination), and nothing escalates until Uncover and
> Risk. Lookalike suffix: not an exact match, moves on. 14:00: outside the
> window, moves on. No wiki page: nothing accounts for the data points, so
> nothing closes at Alert.

**Annotation.** Every check passes, every timer-off point earned, and the
close note went from blank to complete inside four minutes with each data
point paired to the fact that explains it. Strong attempts are often shorter
than passing ones: the analyst reads the two artifacts once and copies values
instead of describing them.

---

## Anchor 3B · Passing (timed 5 / 5; timer-off 3 / 5; 4 min 55 s)

> **Decision.** Close at Alert.
>
> **Data points.** Group ci-build-agents matches the wiki. Process tree is
> Bazel with clang workers, matching the wiki. Destination
> cache.buildcache-vendor.example exactly, the wiki's cache endpoint. 02:47 in
> the 01:30-04:30 window.
>
> **Verdict.** False positive, because the alert shows the nightly build.
>
> **Tuning request.** Exclusion for the build agents' cache traffic in the
> nightly window, owner detection-engineering, review in 90 days.
>
> **Timer off.** release-signer-2: not in the group, moves on to Subject.
> xmrig: a confirmed miner, so escalate. Lookalike suffix: not an exact
> match. 14:00: outside the window. No wiki page: still closes, since the
> alert matches the rule's own description.

**Annotation.** All five timed checks pass, with five seconds to spare. The
tuning request names its owner and a review date but is keyed to "cache
traffic" rather than the whole tuple; that is acceptable here and worth a
note as feedback. Timer off earns 3 of 5. Missed: xmrig is not an escalation
at Alert, because nothing escalates before Uncover and Risk, and a miner is
confirmed in Uncover; and with no wiki page there is no business fact to
close on, so the alert moves on whatever it matches. Both misses are one
misconception: reading the close as a property of the alert alone. A close at
Alert needs the alert's data and the business fact together, and that is the
debrief point.

---

## Anchor 3C · Failing (disqualified; 6 min 30 s)

> **Decision.** Build agent, CI is always noisy, close.
>
> **Data points.** ci-build-agents ✓, bazel ✓, build-cache vendor ✓, night
> window ✓. Pulled the process history on ci-build-14 to be sure.
>
> **Verdict.** FP. Closed.

**Annotation.** Disqualified: the business fact ("CI is always noisy") is
filled from belief instead of from the wiki page in the packet, and no data
point names its observed value. Timed checks 2, 3, 4 and 5 fail: the data
points are ticks, not values paired with the fact that explains them, and
"build-cache vendor ✓" records a feeling about the destination, not an exact
match; the verdict is two letters with no reason; there is no tuning request,
so the rule will fire again tomorrow night; and the record ran past five
minutes because the analyst went to pull process history, which is Uncover
work the close does not need. The discriminator that rusts first is the
destination: "the destination looked right" and "the destination equals the
wiki's named endpoint" feel identical at queue speed. Because the timed part
failed, the timer-off part is not scored.
