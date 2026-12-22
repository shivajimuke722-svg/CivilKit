# CivilKit
Offline civil engineering practice for diploma students. Open index.html in a modern browser. No account, build, storage or network needed.

मोबाइलवर index.html ब्राउझरमध्ये उघडा. विषय निवडा, प्रश्नातील आकडे भरा आणि उत्तराखालील पायऱ्या तपासा.

* Beam — four standard elastic beam cases. Downward loads, constant EI, small deflections, slope magnitudes in radians. Point load in kN, UDL in kN/m. Dashed curves are schematic.
* Concrete — approximate volume batching with editable assumptions. The example uses a dry volume multiplier of 1.54, bulk density of 1440 kg/m³ and a 1:2:4 ratio. Not a mix design.
* BBS — group straight or premeasured bars by diameter, quantity and final cut length. Enter all allowances yourself. Steel density assumed 7850 kg/m³. No detailing or code checks.
* Formulas — six problems across hydraulics, soils, estimating and section properties. Use the Darcy friction factor. Gravity is 9.81 m/s².

For classroom practice only. Not an official MSBTE solution or a design tool.
Beam reference: [University of Bologna, Appendix on beam deflection](https://corsi.unibo.it/2cycle/CivilEngineering/preparing-for-enrolment-study-skills-and-study-materials/ice-breaking-notes-asm_.pdf#page=38).

## Development
Edit index.html directly. Run node verify.cjs with Node 18+ for numerical checks using a mock document. For optional mobile viewport tests, install Python Playwright and its Chromium browser, then run python test.py. Include a worked example with formula changes.

Apache License 2.0. See LICENSE.
