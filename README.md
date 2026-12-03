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

### Wireless Sensor Node for Space Applications — ISRO PRL

ATmega128-based multi-sensor node (TSL2561, BMP280, AHT20, RTD) with calibration, Zigbee telemetry and a Python ground-station GUI, developed during a project internship at ISRO's Physical Research Laboratory.

Repository:

[PRL Wireless Sensor Network](https://github.com/dvvansia/prl-wsn-project)

### CubeSat OBC Power Distribution Unit

A design-stage CubeSat-oriented power-distribution system with regulated rails, circuit-protection concepts, current sensing and telemetry interfaces.

Repository:

[CubeSat OBC Power Distribution](https://github.com/dvvansia/CubeSat_OBC_Power_Distribution)

### Satellite-Oriented Sensor Node

A completed sensor-node schematic integrating environmental sensors, an ATmega328P microcontroller, 3.3 V regulation and an XBee communication interface.

Repository:

[Satellite Sensor Node](https://github.com/dvvansia/Satelliet_Sensor_Node)

## Supporting projects

- [RF Link Budget Calculator](https://github.com/dvvansia/RF_Link_Budget_Calculator)
- [DC–DC Buck Converter Simulation](https://github.com/dvvansia/buck_convertor_LTSpice)
- [ADC Sensor Interface Simulation](https://github.com/dvvansia/adc_sensor_interface_proteus)
- [Bearing Defect Detection](https://github.com/dvvansia/nbc-bearings-project) — published at GINOTECH 2025 (IEEE)
- [Pothole Detection with YOLO](https://github.com/dvvansia/Pothole-Detection-usinh-YOLO)

## Site design

- Light layout set in one typeface (Archivo); related content grouped in white panels
- Each main project has its own block diagram of how the hardware fits together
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
└── assets/
    ├── css/style.css   # layout and type
    ├── js/main.js      # orbit propagation for the ground-track figure
    ├── img/land.svg    # coastline outline for the map
    └── docs/
        └── Dhruvrajsinh_Vansia_CV.pdf
