# As-Is vs. To-Be Process Efficiency & Ishikawa Fishbone Studio

**Live Demo:** [https://e6nola.github.io/process-kpi-fishbone-mapper/](https://e6nola.github.io/process-kpi-fishbone-mapper/)

An interactive Business Process Reengineering (BPR) and Quality Engineering studio combining **As-Is vs. To-Be** process step modeling with a live **Ishikawa 6M Fishbone** root-cause diagrammer.

## Test one process change

1. Set the problem head to “Order entry takes too long.” Add “Duplicate typing” under **Method** and locate the new cause on the diagram.
2. Choose one process step. Record its current and proposed times, then reduce only the proposed time by one minute. Keep monthly volume fixed.
3. Compare the two bars for that step and the annual hours saved. At 600 transactions per month, one minute saved per transaction adds `600 × 12 ÷ 60 = 120` hours per year.

The diagram records a possible explanation. The time estimate comes from the step editor, so you can test the explanation against measured durations.

## Key Capabilities

- **Live SVG Ishikawa 6M Fishbone Studio**: Add, toggle, or remove causal factors across `Man`, `Machine`, `Method`, `Material`, `Measurement`, and `Environment`, plus edit the Problem Head statement with instant SVG redraws.
- **As-Is vs. To-Be Process Step Editor**: Modify manual vs. automated cycle times (minutes), error rates (`%`), automation levers, and monthly transaction volume to quantify operational efficiency gains.
- **Executive BPR Scorecard & Bar Chart**: Real-time calculation of cycle-time compression `%`, annual labor hours saved, average error-rate reduction, and side-by-side SVG step duration comparison.
- **Persistence & Export**: Full `localStorage` persistence with Reset Demo and structured CSV export covering both workflow steps and 6M causes.

## Information Systems Domain Context

Bridges business process analysis and root-cause quality engineering: diagnosing systemic bottlenecks across people, IT systems, methods, data inputs, metrics, and operating environment before justifying automation investments with quantified annual hours saved.

## Tech Stack

- Vanilla HTML5, CSS3, ES6+ JavaScript (zero external dependencies)
- Inline SVG Fishbone & comparison charts in an editorial light theme (`#FAF8F5` / `#12263A` / `#16587B`)

## Author

**Muhammad Sultan Hafidz Herawan (E6nola)**
