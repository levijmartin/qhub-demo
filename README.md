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
