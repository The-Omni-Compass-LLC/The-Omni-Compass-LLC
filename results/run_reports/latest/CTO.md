# The 500-run set from the jump generator, base 3282569013: the report for the CTO

> © 2026 Dubra Software Inc. / The Omni-Compass LLC. All rights reserved. **Evaluation and Simulation use only.** Any commercial use, commercialization, monetization, production use, redistribution or hosted service of any part of Omni-Compass requires a signed, paid Omni-Compass Enterprise License, or, for a pilot, a signed, paid pilot agreement for the systems and dates it names, from Dubra Software Inc. / The Omni-Compass LLC. Every copy, export, report and printout carries this notice with `LICENSE`, `NOTICE` and `DISCLOSURES.md`. `SPDX-License-Identifier: LicenseRef-OmniCompass-Evaluation-1.0` All patents, copyrights and trademarks filed in the USA. www.omni-compass.com

Engine omni-v27 (digest 34548e45437a05bd, 65 files); the set written 2026-11-29T06:11:15Z; GitHub run 46232241973 (engine-runs, commit `b7766f14b6`, https://github.com/The-Omni-Compass-LLC/The-Omni-Compass-LLC/actions/runs/46232241973). Evidence class S: the engine's own models, run on its own ranges. It shows that the Python, the C++ harness and the live engine's page compute the same mathematics, and what that mathematics does; it is never a benchmark of real software or hardware (the live engine's monograph, section 4.1). Run and scored by Dubra Software Inc. / The Omni-Compass LLC's own code. No outside party has reviewed or approved these results.

## 1. The answer

Omni-Compass brought 500 of 500 runs to a stable basin. The plant left alone brought 472. Omni-Compass certified 500; the plant alone 418. Omni-Compass got there in 5.50 macro steps on average; the plant alone took 9.46. Every gauge reads GAIN, in the engine's own mathematics (class S). Three implementations, the Python, the C++ harness and the page's own code, computed it independently and gave the same digest on all 500 runs. That is not an opinion. It is arithmetic, and anyone can repeat it.

| Gauge (what it is for) | Native alone | Omni-Compass on top | Change against native | 95% interval | Reading |
|---|---|---|---|---|---|
| runs brought to a basin, conveyed (more is better) | 472 of 500 | 500 of 500 | up 5.9% | raw +3.7 to +8.0 points | GAIN |
| runs certified in a basin (more is better) | 418 of 500 | 500 of 500 | up 19.6% | raw +13.3 to +19.9 points | GAIN |
| macro steps to be conveyed, mean (fewer is better) | 9.464 | 5.496 | down 41.9% | raw −4.32 to −3.61 steps | GAIN |

## 2. The proof: three implementations, one digest

| Set | The Python's digest | The C++ harness | The live page's own code |
|---|---|---|---|
| the engine's runs | `33aa3b9f0000125d…` | `33aa3b9f0000125d…`, the same, 500 of 500 runs agree | `33aa3b9f0000125d…`, the same |
| the core's Monte Carlo | `84d1c9caf1ff51ce…` | `84d1c9caf1ff51ce…`, the same, 2000 of 2000 run-ways agree | `84d1c9caf1ff51ce…`, the same |

The ladder: the first 1, 10, 100 and 500 runs of the same set, each its own digest, so a shorter reading by the page or the C++ is checked against the Python's rung.

| Rung | Runs | The Python's digest | The C++ harness's digest | The same |
|---|---|---|---|---|
| 1 | 1 | `60299c70258f7197…` | `60299c70258f7197…` | yes |
| 2 | 10 | `1ced40ac584a6b7e…` | `1ced40ac584a6b7e…` | yes |
| 3 | 100 | `68f9b7aef083fdac…` | `68f9b7aef083fdac…` | yes |
| 4 | 500 | `33aa3b9f0000125d…` | `33aa3b9f0000125d…` | yes |

## 3. Every way of the core's Monte Carlo

| Way | Conveyed (95% interval) | Certified | Mean step conveyed | In a basin at the last step |
|---|---|---|---|---|
| Omni-Compass on top, toward the nearest basin | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 5.496 | 500 of 500 |
| native: the plant alone, u = 0 | 472 of 500 (92.0% to 96.1%) | 418 of 500 | 9.464 | 466 of 500 |
| Omni-Compass aimed at the wrong basin | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 6.748 | 500 of 500 |
| Omni-Compass on top, the double well's μ at 0 | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 5.484 | 500 of 500 |

## 4. Check it yourself

```
bash scripts/prove_runs.sh 3282569013 500
```

Or run the public workflow `prove-runs.yml` on GitHub, or the container `deploy/Dockerfile.proof`. The same base gives the same digests on any machine. A different digest is a fault, and it would show.

## 5. Where it stops

- This is a model (class S): the engine's own mathematics on its own ranges, not a benchmark of real software.
- The measured results (class L, live software; class P, a physical meter) are the three-run tables, each on its own engine, read by the same key, losses included.
- Run and scored by Dubra Software Inc. / The Omni-Compass LLC's own code. No outside party has reviewed or approved these results.

---

*© 2026 Dubra Software Inc. / The Omni-Compass LLC. All rights reserved. **Evaluation and Simulation use only.** Any commercial use, commercialization, monetization, production use, redistribution or hosted service of any part of Omni-Compass requires a signed, paid Omni-Compass Enterprise License, or, for a pilot, a signed, paid pilot agreement for the systems and dates it names, from Dubra Software Inc. / The Omni-Compass LLC. Every copy, export, report and printout carries this notice with `LICENSE`, `NOTICE` and `DISCLOSURES.md`. All patents, copyrights and trademarks filed in the USA. www.omni-compass.com*
