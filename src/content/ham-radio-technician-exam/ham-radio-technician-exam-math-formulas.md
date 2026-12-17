---
title: "Ham Radio Technician Exam Math: Formulas and Examples"
description: "Find the right formula for volts, amps, ohms, watts or wavelength. Follow worked Technician exam examples, convert units and check dB power ratios."
published: 2026-09-24
summary: "Keep the small amount of Technician math predictable: identify the quantity and unit first, select the relationship, substitute values with units, and check whether the answer is physically sensible."
order: 3
related:
  - how-the-technician-exam-is-structured
  - 14-day-ham-radio-technician-study-plan
  - technician-license-privilege-landmarks
---

## Which formula do I need?

Start with the unit the question asks for. In the first four rows, the same circuit has a 12 V supply and a 6 Ω resistance. Each row shows how to find one missing value.

| Find | Formula | Worked example |
| --- | --- | --- |
| Current (A) | I = E ÷ R | 12 V ÷ 6 Ω = **2 A** |
| Voltage (V) | E = I × R | 2 A × 6 Ω = **12 V** |
| Resistance (Ω) | R = E ÷ I | 12 V ÷ 2 A = **6 Ω** |
| DC power (W) | P = E × I | 12 V × 2 A = **24 W** |
| Wavelength (m) | 300 ÷ frequency in MHz | 300 ÷ 146 ≈ **2.05 m** |

**Try it with milliamps.** A receiver draws 250 mA from a 12 V supply. How much power does it use?

Divide 250 by 1,000 to get 0.25 A. Multiply 12 V by 0.25 A to get **3 W**. Check by working backward. Dividing 3 W by 12 V gives 0.25 A, the original current.

## Start with the four quantities

| Quantity | Common symbol | Unit |
| --- | --- | --- |
| Voltage / electrical potential difference | E | volt (V) |
| Current | I | ampere (A) |
| Resistance | R | ohm (Ω) |
| Power | P | watt (W) |

Learn the quantities before reaching for a formula.

## Ohm's Law

The three useful forms are:

**E = I × R**

**I = E / R**

**R = E / I**

Examples from the study material:

- 12 V with 4 A gives **3 ohms** of resistance.
- 120 V across 80 ohms gives **1.5 A** of current.

A simple physical check helps: with the same resistance, more voltage should produce more current; with the same voltage, more resistance should reduce current.

## DC electrical power

Use:

**P = E × I**

Rearrange it when the unknown changes:

**I = P / E**

**E = P / I**

Examples:

- 13.8 V at 10 A = **138 W**
- a 12 V load using 120 W draws **10 A**

## Wavelength in meters

For a quick free-space estimate:

**wavelength in meters ≈ 300 / frequency in MHz**

At 146 MHz:

**300 / 146 ≈ 2.05 meters**

That is also a useful reminder of why the 144–148 MHz amateur band is commonly called the 2-meter band.

## Metric-prefix conversions

Keep the powers of one thousand visible:

- giga = 10⁹
- mega = 10⁶
- kilo = 10³
- base unit = 10⁰
- milli = 10⁻³
- micro = 10⁻⁶
- nano = 10⁻⁹
- pico = 10⁻¹²

Examples from the Technician material:

- 1.5 A = **1500 mA**
- 1,500,000 Hz = **1.5 MHz**
- 500 mW = **0.5 W**

Write the starting and finishing units before moving the decimal.

## Decibel power-ratio anchors

The exam material uses a few high-value landmarks:

- **+3 dB ≈ twice the power**
- **+6 dB ≈ four times the power**
- **+10 dB = ten times the power**
- **-6 dB ≈ one-quarter the power**

For example, increasing from 20 W to 200 W is a +10 dB change because the power increased by a factor of ten.

## A six-step calculation routine

When a calculation question appears:

1. write the quantity being asked for;
2. write the unit you need;
3. choose the relationship;
4. convert prefixes before calculating if necessary;
5. substitute the values with their units;
6. ask whether the result is sensible.

This catches many errors caused by using the right numbers with the wrong relationship or by overlooking milli-, kilo-, or mega-.

## Do not let math crowd out the rest of the blueprint

Electrical principles account for four questions on a normal Technician exam, but the test still draws one question from every official group.

Use the formulas as a compact tool, then return to the wider [35-group exam blueprint](/ham-radio-technician-exam/how-the-technician-exam-is-structured/).
