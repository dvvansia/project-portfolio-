# Satellite Avionics & Embedded Systems Portfolio

Professional engineering portfolio of **Dhruvrajsinh Vansia**, an MSc Space Sciences and Technologies student at the University of Bremen.

The portfolio presents spacecraft-oriented projects across:

- Satellite avionics
- Power conversion and distribution
- Sensor electronics
- Embedded data acquisition
- RF communication analysis
- Computer vision and machine learning

## Links

- LinkedIn: [linkedin.com/in/dhruvrajsinh-vansia1805](https://www.linkedin.com/in/dhruvrajsinh-vansia1805/)
- GitHub: [github.com/dvvansia](https://github.com/dvvansia)
- CV (PDF): [Google Drive](https://drive.google.com/file/d/1xiaDCIqPQ3-6p67Y7pTAmMgNpGPoid_y/view?usp=drive_link)

## Live website

[https://dvvansia.github.io/project-portfolio-/](https://dvvansia.github.io/project-portfolio-/)

## Featured projects

### CubeSat avionics set (2026)

Nine linked projects that together make the electronics of a small Earth-observation CubeSat.
All are designs or simulations; none has been built yet.

| No. | Project | Status |
|---|---|---|
| 01 | [12 V to 3.3 V buck converter](https://github.com/dvvansia/Buck-Converter-LTspice) | LTspice simulation |
| 02 | [Power distribution unit, simulated](https://github.com/dvvansia/CubeSat-PDU-LTspice) | LTspice simulation |
| 03 | [Power distribution unit](https://github.com/dvvansia/CubeSat-PDU-KiCad) | KiCad schematic, no PCB |
| 04 | [Magnetometer board](https://github.com/dvvansia/CubeSat-Magnetometer-Interface-KiCad) | KiCad schematic, no PCB |
| 05 | [Environmental and inertial sensor board](https://github.com/dvvansia/CubeSat-Multi-Sensor-Board-KiCad) | KiCad schematic, no PCB |
| 06 | [On-board computer (STM32L476)](https://github.com/dvvansia/CubeSat-OBC-Data-Handling-Board-KiCad) | 4-layer PCB routed, firmware builds, not built |
| 07 | [LoRa telemetry board](https://github.com/dvvansia/CubeSat-LoRa-Telemetry-Interface-Board-KiCad) | 2-layer PCB routed, not built or RF tested |
| 08 | [Battery undervoltage cut-off](https://github.com/dvvansia/Battery-Undervoltage-Protection-LTspice) | LTspice simulation |
| 09 | [System integration](https://github.com/dvvansia/CubeSat-System-Integration-KiCad) | Interconnect schematic and cut-off carrier PCB, not built |

### Satellite power and attitude control hardware (2026)

Engineering prototypes for a 28 V satellite bus. Designed and simulated, with 4-layer PCBs routed; not built or bench-tested.

| No. | Project | Status |
|---|---|---|
| 12 | [28 V / 2 A latching current limiter](https://github.com/dvvansia/Latching-Current-Limiter-28V-KiCad) | 4-layer PCB routed, not bench-validated |
| 13 | [Reaction wheel motor drive](https://github.com/dvvansia/Reaction-Wheel-Motor-Drive-KiCad) | 4-layer PCB routed, not bench-validated |

### Wireless Sensor Node for Space Applications — ISRO PRL

ATmega128-based multi-sensor node (TSL2561, BMP280, AHT20, RTD) with calibration, Zigbee telemetry and a Python ground-station GUI, developed during a project internship at ISRO's Physical Research Laboratory.

Repository: [PRL Wireless Sensor Network](https://github.com/dvvansia/prl-wsn-project)

### Satellite-Oriented Sensor Node

A completed sensor-node schematic integrating environmental sensors, an ATmega328P microcontroller, 3.3 V regulation and an XBee communication interface.

Repository: [Satellite Sensor Node](https://github.com/dvvansia/Satelliet_Sensor_Node)

## Supporting projects

- [RF Link Budget Calculator](https://github.com/dvvansia/RF_Link_Budget_Calculator)
- [ADC Sensor Interface Simulation](https://github.com/dvvansia/ADC_Sensor_Interface_Proteus)
- [Bearing Defect Detection](https://github.com/dvvansia/nbc-bearings-project) — published at GINOTECH 2025 (IEEE)

## Site design

- Light layout set in one typeface (Archivo); related content grouped in white panels
- An overview diagram shows how the CubeSat boards connect; each project has its own block diagram or a KiCad render
- The opening figure is a live ground track of a 550 km sun-synchronous orbit, computed in the browser
  (two-body motion with J2 nodal precession), showing the current sub-satellite point and the next pass near Bremen
- Coastlines from [Natural Earth](https://www.naturalearthdata.com/) (public domain)
- No build step, no frameworks; respects `prefers-reduced-motion`

## Project maturity policy

Project status is stated explicitly throughout the website.

Examples include:

- Design stage
- Schematic complete
- LTspice simulation
- Proteus simulation
- Software analysis tool
- Embedded project

Simulation and design-stage work is not represented as fabricated, environmentally tested or flight-qualified hardware.

## Repository structure

```text
project-portfolio-/
├── index.html          # page content
├── README.md
├── LICENSE
└── assets/
    ├── css/style.css   # layout and type
    ├── js/main.js      # orbit propagation for the ground-track figure
    └── img/
        ├── land.svg               # coastline outline for the map
        ├── obc-board-render.jpg   # KiCad renders of the OBC and LoRa boards
        ├── lora-board-render.jpg
        └── social-preview.jpg     # image shown when the link is shared
