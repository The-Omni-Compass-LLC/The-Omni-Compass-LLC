# The 500-run set from the jump generator, base 3305112017: the report for the CTO

> © 2026 Dubra Software Inc. / The Omni-Compass LLC. All rights reserved. **Evaluation and Simulation use only.** Any commercial use, commercialization, monetization, production use, redistribution or hosted service of any part of Omni-Compass requires a signed, paid Omni-Compass Enterprise License, or, for a pilot, a signed, paid pilot agreement for the systems and dates it names, from Dubra Software Inc. / The Omni-Compass LLC. Every copy, export, report and printout carries this notice with `LICENSE`, `NOTICE` and `DISCLOSURES.md`. `SPDX-License-Identifier: LicenseRef-OmniCompass-Evaluation-1.0` All patents, copyrights and trademarks filed in the USA. www.omni-compass.com

Engine omni-v27 (digest 34548e45437a05bd, 65 files); the set written 2026-11-29T10:58:30Z; GitHub run 46254784977 (engine-runs, commit `a89386131d`, https://github.com/The-Omni-Compass-LLC/The-Omni-Compass-LLC/actions/runs/46254784977). Evidence class S: the engine's own models, run on its own ranges. It shows that the Python, the C++ harness and the live engine's page compute the same mathematics, and what that mathematics does; it is never a benchmark of real software or hardware (the live engine's monograph, section 4.1). Run and scored by Dubra Software Inc. / The Omni-Compass LLC's own code. No outside party has reviewed or approved these results.

## 1. The answer

Omni-Compass brought 500 of 500 runs to a stable basin. The plant left alone brought 460. Omni-Compass certified 500; the plant alone 412. Omni-Compass got there in 5.56 macro steps on average; the plant alone took 9.67. Every gauge reads GAIN, in the engine's own mathematics (class S). Three implementations, the Python, the C++ harness and the page's own code, computed it independently and gave the same digest on all 500 runs. That is not an opinion. It is arithmetic, and anyone can repeat it.

| Gauge (what it is for) | Native alone | Omni-Compass on top | Change against native | 95% interval | Reading |
|---|---|---|---|---|---|
| runs brought to a basin, conveyed (more is better) | 460 of 500 | 500 of 500 | up 8.7% | raw +5.8 to +10.7 points | GAIN |
| runs certified in a basin (more is better) | 412 of 500 | 500 of 500 | up 21.4% | raw +14.4 to +21.2 points | GAIN |
| macro steps to be conveyed, mean (fewer is better) | 9.672 | 5.556 | down 42.6% | raw −4.48 to −3.75 steps | GAIN |

## 2. The proof: three implementations, one digest

| Set | The Python's digest | The C++ harness | The live page's own code |
|---|---|---|---|
| the engine's runs | `309857624a742a42…` | `309857624a742a42…`, the same, 500 of 500 runs agree | `309857624a742a42…`, the same |
| the core's Monte Carlo | `19d6af7deddd7a32…` | `19d6af7deddd7a32…`, the same, 2000 of 2000 run-ways agree | `19d6af7deddd7a32…`, the same |

The ladder: the first 1, 10, 100 and 500 runs of the same set, each its own digest, so a shorter reading by the page or the C++ is checked against the Python's rung.

| Rung | Runs | The Python's digest | The C++ harness's digest | The same |
|---|---|---|---|---|
| 1 | 1 | `fff2372c7d4d20db…` | `fff2372c7d4d20db…` | yes |
| 2 | 10 | `9f827b6c1d28f0d9…` | `9f827b6c1d28f0d9…` | yes |
| 3 | 100 | `905846f13accc021…` | `905846f13accc021…` | yes |
| 4 | 500 | `309857624a742a42…` | `309857624a742a42…` | yes |

## 3. Every way of the core's Monte Carlo

| Way | Conveyed (95% interval) | Certified | Mean step conveyed | In a basin at the last step |
|---|---|---|---|---|
| Omni-Compass on top, toward the nearest basin | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 5.556 | 500 of 500 |
| native: the plant alone, u = 0 | 460 of 500 (89.3% to 94.1%) | 412 of 500 | 9.672 | 466 of 500 |
| Omni-Compass aimed at the wrong basin | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 6.710 | 500 of 500 |
| Omni-Compass on top, the double well's μ at 0 | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 5.548 | 500 of 500 |

## 4. Check it yourself

```
bash scripts/prove_runs.sh 3305112017 500
```

Or run the public workflow `prove-runs.yml` on GitHub, or the container `deploy/Dockerfile.proof`. The same base gives the same digests on any machine. A different digest is a fault, and it would show.

## 5. Where it stops

- This is a model (class S): the engine's own mathematics on its own ranges, not a benchmark of real software.
- The measured results (class L, live software; class P, a physical meter) are the three-run tables, each on its own engine, read by the same key, losses included.
- Run and scored by Dubra Software Inc. / The Omni-Compass LLC's own code. No outside party has reviewed or approved these results.

---

*© 2026 Dubra Software Inc. / The Omni-Compass LLC. All rights reserved. **Evaluation and Simulation use only.** Any commercial use, commercialization, monetization, production use, redistribution or hosted service of any part of Omni-Compass requires a signed, paid Omni-Compass Enterprise License, or, for a pilot, a signed, paid pilot agreement for the systems and dates it names, from Dubra Software Inc. / The Omni-Compass LLC. Every copy, export, report and printout carries this notice with `LICENSE`, `NOTICE` and `DISCLOSURES.md`. All patents, copyrights and trademarks filed in the USA. www.omni-compass.com*
