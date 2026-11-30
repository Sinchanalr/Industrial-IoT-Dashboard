# Industrial Safety and Machine Health Monitoring Dashboard

A web-based simulation dashboard designed to demonstrate industrial safety monitoring and machine health analysis using simulated sensor readings.

## Project Overview

This dashboard demonstrates how an industrial monitoring system can display environmental conditions, worker presence, machine health, gas detection and contextual risk alerts through a single interface.

It uses artificial sensor readings and predefined operating scenarios to demonstrate the monitoring and alert logic.

## Features

- **Overview Dashboard:** Displays temperature, humidity, worker presence, vibration, gas detection, current and overall risk.
- **Environmental Monitoring:** Displays simulated temperature and humidity readings.
- **Worker Safety Monitoring:** Includes worker presence monitoring in the dashboard interface.
- **Machine Health Monitoring:** Demonstrates vibration and current monitoring.
- **Gas Monitoring:** Displays simulated gas detection status.
- **Sensor Fusion:** Demonstrates contextual risk assessment using multiple sensor conditions.
- **Alerts:** Displays generated safety alerts.
- **Analytics:** Visualises temperature and humidity trends using charts.
- **Event Logs:** Maintains recent monitoring events.
- **Simulation Controls:** Allows users to select different industrial operating scenarios.

## Simulation Scenarios

The dashboard includes the following scenarios:

1. Automatic Simulation
2. Normal Factory Operation
3. Gas Detection + Worker Present
4. Gas Detection Only
5. High Temperature + Vibration

## Contextual Risk Assessment

The dashboard demonstrates rule-based sensor fusion:

| Condition | Risk Level |
|---|---|
| Gas detected and worker present | CRITICAL |
| Gas detected alone | WARNING |
| High temperature with vibration | WARNING |
| Normal operating conditions | NORMAL |

This demonstrates how combining sensor conditions can provide more meaningful alerts than monitoring individual sensor readings independently.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Chart.js

## Project Structure

```text
Industrial-IoT-Dashboard/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` in a web browser.
3. Use the simulation controls to select different operating scenarios.
4. Observe the sensor readings, risk levels, alerts and charts.

An internet connection is required to load the Chart.js library from its CDN.

## Important Note

**This repository currently contains the standalone simulation dashboard.**

The displayed readings are artificially generated for demonstration purposes. They are not live readings from physical sensors or an ESP32/Raspberry Pi connection.

The hardware-integrated dashboard will be added separately as part of the Industrial Safety and Machine Health Monitoring Using IoT Edge Gateway project.

## Author

Sinchana L R

Electronics and Communication Engineering Student
