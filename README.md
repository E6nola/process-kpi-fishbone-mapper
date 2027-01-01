# As-Is vs. To-Be Process Efficiency & Ishikawa Fishbone Studio

![process-kpi-fishbone-mapper preview](assets/preview.png)


**Live Demo:** [https://e6nola.github.io/process-kpi-fishbone-mapper/](https://e6nola.github.io/process-kpi-fishbone-mapper/)

An interactive Business Process Reengineering (BPR) and Quality Engineering studio combining **As-Is vs. To-Be** process step modeling with a live **Ishikawa 6M Fishbone** root-cause diagrammer.

## Test one process change

1. Set the **Effect / Problem Head** input to `Order entry takes too long.` Select **Method**, enter `Duplicate typing`, click **Add 6M Cause**, and locate the new branch on the Fishbone diagram.
2. Set **Monthly Volume** to `600`, pick one stage in the **Process Step Ledger**, note its As-Is and To-Be durations, and lower only the To-Be time by one minute.
3. Compare the paired step bars, proportional cycle composition tape, and **Annual Hours Saved** in the Efficiency Settlement drawer. At 600 transactions per month, one minute saved per transaction adds `600 x 12 / 60 = 120` hours per year.

The Fishbone diagram captures candidate root causes. Measured step durations in the ledger quantify the operational return of removing them.

## Key Capabilities

- **Benchmark Broadsheet & Proportional Tape**: Live cycle-time compression percentage, per-transaction time saved, defect-rate delta, automatic primary bottleneck detection, and a 3-segment proportional composition tape (Bottleneck Reclaimed, Other Stages Reclaimed, and To-Be Residual).
- **Interactive SVG Ishikawa 6M Fishbone Studio**: Filter by 6M category (`Man`, `Machine`, `Method`, `Material`, `Measurement`, `Environment`), click diagram category headers or nodes directly to filter or spotlight the primary culprit, toggle or remove factors, and edit the Problem Head with instant vector redraws.
- **Process Step Ledger & Scenario Presets**: Switch between three built-in BPR benchmarks (**Order-to-Cash**, **Hospital Discharge**, and **Procurement PO**), or edit cycle times, error rates, automation levers, monthly volume, and hourly labor rate inline.
- **Persistence & Export**: Automatic `localStorage` persistence with scenario reset, structured CSV export (process steps, 6M factors, annual hours, and labor savings), standalone Ishikawa `.svg` download, and print-ready broadsheet styling.

## Tech Stack

- Vanilla HTML5, CSS3, ES6+ JavaScript (zero runtime dependencies)
- High-contrast editorial broadsheet UI (`Newsreader` + `Plus Jakarta Sans`, `#FFFFFF` / `#ECEEE9` / `#0A0A0A` / `#1D1D1F`) with inline architectural SVGs

## Author

**Muhammad Sultan Hafidz Herawan**
S1 Sistem Informasi · Fakultas Teknologi Cerdas (FTC) · Universitas Dian Nuswantoro (UDINUS)
