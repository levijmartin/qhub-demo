# QHub Unified — Packet Verification Demo

Standalone static simulation. No backend, Neon, database, account, telemetry, or external dependencies. Completely separate from Pest Platform.

## Run / test
Use Node 22+ for development checks: npm run build. Serve public/ with any static HTTP server (for example python -m http.server 8080 --directory public), then open http://localhost:8080. Web Crypto requires HTTPS or localhost; do not open index.html directly.

## Render
Create **New → Static Site**, connect levijmartin/qhub-demo, select main.
- Build command: npm run build
- Publish directory: public
- No start command or environment variables.

The repository must first be published and your Render GitHub integration granted access. A local build is not deployment proof.

## Demo walkthrough
1. Initially all five packets verify and the gate releases.
2. Tamper with S01: gate blocks despite four intact peers.
3. Reset. Disconnect S01: gate stays released (four-of-five).
4. Disconnect S02: gate blocks. Reset restores the baseline.

Hashes are real SHA-256; readings and peer availability are fictional. Baseline hashes are in browser memory and not signed or independently trusted. The gate is a centralized toy rule, not distributed consensus. No physical, seismic, cryptographic authentication, or zero-defect safety claims. No data persists or leaves the browser.

## Contribution boundaries
Keep this demo static and synthetic. Do not add credentials or customer information. Run npm run build before changes are committed. Reference artwork stays outside public/ and under ignored private-reference/; the demo uses original HTML/CSS, not copied image assets. No third-party license or ownership rights are asserted.

## Reflex controller concept panel
Three inputs represent the same fictional quantity (0–100). The median drives a toy response: below 45 → +1 increase; above 55 → −1 decrease; otherwise 0 hold. At least one pair must be within 5 units; invalid readings or lack of agreement inhibits output, represented by null rather than a hold command.

Try low/high presets, inject an extreme C reading, try no agreement, and reset. Packet and reflex controls are independent. There is no simulated physical plant or feedback convergence claim. Two agreeing faulty sensors can fool the rule. This is not FPGA implementation, an energy recovery demonstration, a Lyapunov proof, or safety-certified control. No dependencies, storage, or backend were added.

## Energy and geometry research lab

Open /lab.html from the existing static deployment. The home page links to this isolated page; packet/reflex logic is unchanged. No dependencies, secrets, backend, GPU, or database are required.

All numeric inputs are hypothetical assumptions, not measured telemetry. The 84.1% preset is not a demonstrated recovery result. Conservative/middle/optimistic buttons alter research assumptions, not statistical confidence intervals. Equal output quality is assumed with an explicit checkbox; unchecking it suppresses relative energy comparisons.

Model contracts:
- GPU kW = count * average watts / 1000. Other IT includes CPU, networking and storage.
- Baseline workload tokens = fleet tokens/second * baseline hours * 3600. Each alternative completes that same token count in baseline hours / throughput ratio. Quality still needs independent validation.
- Facility kW = (GPU kW + other IT kW) * PUE; PUE is fixed across modes, and its overhead is not all cooling. Facility kWh = kW * duration. J/token = kWh * 3,600,000 / tokens.
- Efficiency mode reduces only GPU power. Custom-silicon mode is a separate hypothesis, not compounded with efficiency mode. Both use the entered alternative throughput ratio.
- Eligible switching kW = baseline GPU kW * eligible fraction. Recovered kW = eligible kW * recovery efficiency. Custom GPU kW = nonrecoverable kW + eligible kW - recovered kW + recovery overhead. Overhead is entered as a fraction of baseline GPU power. Recovery is internal and deducted once. Real hardware needs circuit and whole-system measurements.
- Gross directly useful heat = IT kWh * heat fraction. No heat credit is subtracted from electricity or cost. Reuse pumps, heat pumps, temperature suitability and demand are excluded; net reuse benefit is unknown.
- 20 rack blocks are a scaled illustration, not a rack layout, temperature simulation, or utilization measurement.

Geometry uses a unit-edge regular tetrahedron and barycentric containment with a 1e-8 tolerance. Degenerate/nonfinite input fails closed. Each input and its toy blended output are checked independently; rejected/inhibited commands are null. This only tests geometric membership, not dynamic safety or controlled invariance. Ternary encoding is separate from actuation and energy estimates. No QEC, independent TMR, silicon recovery, H200 identity, FPGA timing, or certification is claimed.

Verification: npm run build checks both new modules and runs energy-unit, accounting, bounds, zero-power, throughput-penalty, thermal-separation, geometry, mixed-batch and asset-link tests in addition to existing packet/reflex tests. Browser rendering and live Render deployment must be checked separately.

## H200 presentation focus
The lab is labeled as an H200 fleet planning scenario, not execution on H200. Default 500 W and token throughput are illustrative assumptions, not vendor specifications. No CUDA benchmark, NVIDIA endorsement, measured savings, or charge-recovery modification is implied. The custom-silicon scenario remains explicitly separate from conventional H200 hardware.
