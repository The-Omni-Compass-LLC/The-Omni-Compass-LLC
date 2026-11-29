# The 500-run set from the jump generator, base 3311095353: the report for the CTO

> © 2026 Dubra Software Inc. / The Omni-Compass LLC. All rights reserved. **Evaluation and Simulation use only.** Any commercial use, commercialization, monetization, production use, redistribution or hosted service of any part of Omni-Compass requires a signed, paid Omni-Compass Enterprise License, or, for a pilot, a signed, paid pilot agreement for the systems and dates it names, from Dubra Software Inc. / The Omni-Compass LLC. Every copy, export, report and printout carries this notice with `LICENSE`, `NOTICE` and `DISCLOSURES.md`. `SPDX-License-Identifier: LicenseRef-OmniCompass-Evaluation-1.0` All patents, copyrights and trademarks filed in the USA. www.omni-compass.com

Engine omni-v27 (digest 34548e45437a05bd, 65 files); the set written 2026-11-29T12:10:27Z; GitHub run 46260768313 (engine-runs, commit `7ad11bc1bb`, https://github.com/The-Omni-Compass-LLC/The-Omni-Compass-LLC/actions/runs/46260768313). Evidence class S: the engine's own models, run on its own ranges. It shows that the Python, the C++ harness and the live engine's page compute the same mathematics, and what that mathematics does; it is never a benchmark of real software or hardware (the live engine's monograph, section 4.1). Run and scored by Dubra Software Inc. / The Omni-Compass LLC's own code. No outside party has reviewed or approved these results.

## 1. The answer

Omni-Compass brought 500 of 500 runs to a stable basin. The plant left alone brought 482. Omni-Compass certified 500; the plant alone 442. Omni-Compass got there in 5.54 macro steps on average; the plant alone took 9.33. Every gauge reads GAIN, in the engine's own mathematics (class S). Three implementations, the Python, the C++ harness and the page's own code, computed it independently and gave the same digest on all 500 runs. That is not an opinion. It is arithmetic, and anyone can repeat it.

| Gauge (what it is for) | Native alone | Omni-Compass on top | Change against native | 95% interval | Reading |
|---|---|---|---|---|---|
| runs brought to a basin, conveyed (more is better) | 482 of 500 | 500 of 500 | up 3.7% | raw +2.1 to +5.6 points | GAIN |
| runs certified in a basin (more is better) | 442 of 500 | 500 of 500 | up 13.1% | raw +9.0 to +14.7 points | GAIN |
| macro steps to be conveyed, mean (fewer is better) | 9.332 | 5.538 | down 40.7% | raw −4.13 to −3.46 steps | GAIN |

## 2. The proof: three implementations, one digest

| Set | The Python's digest | The C++ harness | The live page's own code |
|---|---|---|---|
| the engine's runs | `7fc9ddaaa277fb1d…` | `7fc9ddaaa277fb1d…`, the same, 500 of 500 runs agree | `7fc9ddaaa277fb1d…`, the same |
| the core's Monte Carlo | `3671089057c94173…` | `3671089057c94173…`, the same, 2000 of 2000 run-ways agree | `3671089057c94173…`, the same |

The ladder: the first 1, 10, 100 and 500 runs of the same set, each its own digest, so a shorter reading by the page or the C++ is checked against the Python's rung.

| Rung | Runs | The Python's digest | The C++ harness's digest | The same |
|---|---|---|---|---|
| 1 | 1 | `aa13dc6c706518e3…` | `aa13dc6c706518e3…` | yes |
| 2 | 10 | `c8ecfd1b7be04c11…` | `c8ecfd1b7be04c11…` | yes |
| 3 | 100 | `c4de0348dd21c18c…` | `c4de0348dd21c18c…` | yes |
| 4 | 500 | `7fc9ddaaa277fb1d…` | `7fc9ddaaa277fb1d…` | yes |

## 3. Every way of the core's Monte Carlo

| Way | Conveyed (95% interval) | Certified | Mean step conveyed | In a basin at the last step |
|---|---|---|---|---|
| Omni-Compass on top, toward the nearest basin | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 5.538 | 500 of 500 |
| native: the plant alone, u = 0 | 482 of 500 (94.4% to 97.7%) | 442 of 500 | 9.332 | 476 of 500 |
| Omni-Compass aimed at the wrong basin | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 6.764 | 500 of 500 |
| Omni-Compass on top, the double well's μ at 0 | 500 of 500 (99.2% to 100.0%) | 500 of 500 | 5.528 | 500 of 500 |

## 4. Check it yourself

```
bash scripts/prove_runs.sh 3311095353 500
```

Or run the public workflow `prove-runs.yml` on GitHub, or the container `deploy/Dockerfile.proof`. The same base gives the same digests on any machine. A different digest is a fault, and it would show.

## 5. Where it stops

- This is a model (class S): the engine's own mathematics on its own ranges, not a benchmark of real software.
- The measured results (class L, live software; class P, a physical meter) are the three-run tables, each on its own engine, read by the same key, losses included.
- Run and scored by Dubra Software Inc. / The Omni-Compass LLC's own code. No outside party has reviewed or approved these results.

---

*© 2026 Dubra Software Inc. / The Omni-Compass LLC. All rights reserved. **Evaluation and Simulation use only.** Any commercial use, commercialization, monetization, production use, redistribution or hosted service of any part of Omni-Compass requires a signed, paid Omni-Compass Enterprise License, or, for a pilot, a signed, paid pilot agreement for the systems and dates it names, from Dubra Software Inc. / The Omni-Compass LLC. Every copy, export, report and printout carries this notice with `LICENSE`, `NOTICE` and `DISCLOSURES.md`. All patents, copyrights and trademarks filed in the USA. www.omni-compass.com*
