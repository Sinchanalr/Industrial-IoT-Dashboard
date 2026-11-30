
/* =========================================
   INDUSTRIAL GUARD
   ADVANCED SIMULATION ENGINE
========================================= */

// Store recent sensor readings
let sensorHistory = {
    labels: [],
    temperature: [],
    humidity: []
};

// Store recent alerts and events
let previousRisk = "";
let previousSensorState = "";
let eventHistory = [];

// Chart references
let temperatureChart = null;
let humidityChart = null;


/* =========================================
   1. GENERATE SIMULATED SENSOR DATA
========================================= */

let selectedScenario = "random";

function generateSensorData() {

    switch (selectedScenario) {

        case "normal":
            return {
                temperature: 28.5,
                humidity: 55,
                workerPresent: false,
                vibration: false,
                gasDetected: false,
                current: 0.8
            };

        case "gas-worker":
            return {
                temperature: 30,
                humidity: 58,
                workerPresent: true,
                vibration: false,
                gasDetected: true,
                current: 0.8
            };

        case "gas-only":
            return {
                temperature: 29,
                humidity: 54,
                workerPresent: false,
                vibration: false,
                gasDetected: true,
                current: 0.7
            };

        case "machine-risk":
            return {
                temperature: 39,
                humidity: 60,
                workerPresent: false,
                vibration: true,
                gasDetected: false,
                current: 1.5
            };

        default:
            return {
                temperature: Number((26 + Math.random() * 15).toFixed(1)),
                humidity: Number((45 + Math.random() * 25).toFixed(1)),
                workerPresent: Math.random() > 0.5,
                vibration: Math.random() > 0.75,
                gasDetected: Math.random() > 0.85,
                current: Number((0.2 + Math.random() * 1.8).toFixed(2))
            };
    }
}

/* =========================================
   2. CONTEXT-AWARE RISK CALCULATION
========================================= */

function calculateRisk(data) {

    if (data.gasDetected && data.workerPresent) {

        return {
            level: "CRITICAL",
            message: "Gas detection with worker presence. Immediate attention required."
        };

    } else if (
        data.gasDetected ||
        (data.temperature > 35 && data.vibration)
    ) {

        return {
            level: "WARNING",
            message: "Abnormal sensor condition detected. Inspection recommended."
        };

    } else {

        return {
            level: "NORMAL",
            message: "No simulated risk condition detected."
        };
    }
}


/* =========================================
   3. UPDATE OVERVIEW CARDS
========================================= */

function updateOverview(data, risk) {

    document.getElementById("temperature").textContent =
        data.temperature + " °C";

    document.getElementById("humidity").textContent =
        data.humidity + " %";

    document.getElementById("worker-status").textContent =
        data.workerPresent ? "Detected" : "Not Detected";

    document.getElementById("vibration-status").textContent =
        data.vibration ? "Detected" : "Normal";

    document.getElementById("gas-status").textContent =
        data.gasDetected ? "Detected" : "Clear";

    document.getElementById("risk-status").textContent =
        risk.level;

    document.getElementById("current-value").textContent =
        data.current + " A";
}


/* =========================================
   4. UPDATE DETAILED MONITORING PANELS
========================================= */

function updateMonitoringPanels(data, risk) {

    document.getElementById("env-temperature").textContent =
        data.temperature + " °C";

    document.getElementById("env-humidity").textContent =
        data.humidity + " %";

    document.getElementById("machine-vibration").textContent =
        data.vibration ? "Vibration Detected" : "Normal";

    document.getElementById("machine-current").textContent =
        data.current + " A";

    document.getElementById("gas-detail").textContent =
        data.gasDetected ? "Gas Detection Reported" : "No Detection";

    document.getElementById("fusion-risk").textContent =
        risk.level;

    document.getElementById("fusion-message").textContent =
        risk.message;
}


/* =========================================
   5. EVENT AND ALERT MANAGEMENT
========================================= */

function addEvent(message, type = "INFO") {

    const time = new Date().toLocaleTimeString();

    eventHistory.unshift({
        time: time,
        message: message,
        type: type
    });

    // Keep only the latest 20 events
    eventHistory = eventHistory.slice(0, 20);

    const logContainer = document.getElementById("event-log");

    logContainer.innerHTML = "";

    eventHistory.forEach(event => {

        const item = document.createElement("p");

        item.textContent =
            `[${event.time}] ${event.type}: ${event.message}`;

        logContainer.appendChild(item);
    });
}


function addAlert(message, level) {

    const alertContainer = document.getElementById("alert-list");

    const item = document.createElement("p");

    item.textContent =
        `[${new Date().toLocaleTimeString()}] ${level}: ${message}`;

    alertContainer.prepend(item);

    // Keep only the latest 10 visible alerts
    while (alertContainer.children.length > 10) {
        alertContainer.removeChild(alertContainer.lastChild);
    }
}


/* =========================================
   6. SENSOR HISTORY
========================================= */

function updateHistory(data) {

    const time = new Date().toLocaleTimeString();

    sensorHistory.labels.push(time);
    sensorHistory.temperature.push(data.temperature);
    sensorHistory.humidity.push(data.humidity);

    // Keep the latest 15 readings
    if (sensorHistory.labels.length > 15) {

        sensorHistory.labels.shift();
        sensorHistory.temperature.shift();
        sensorHistory.humidity.shift();
    }
}


/* =========================================
   7. CREATE CHARTS
========================================= */

function initializeCharts() {

    if (typeof Chart === "undefined") {

        console.warn("Chart.js is unavailable. Check your internet connection.");

        return;
    }

    const temperatureCanvas =
        document.getElementById("temperatureChart");

    const humidityCanvas =
        document.getElementById("humidityChart");

    temperatureChart = new Chart(temperatureCanvas, {

        type: "line",

        data: {
            labels: [],
            datasets: [{
                label: "Temperature (°C)",
                data: [],
                borderWidth: 2,
                tension: 0.35
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });


    humidityChart = new Chart(humidityCanvas, {

        type: "line",

        data: {
            labels: [],
            datasets: [{
                label: "Humidity (%)",
                data: [],
                borderWidth: 2,
                tension: 0.35
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });
}


/* =========================================
   8. REFRESH GRAPHS
========================================= */

function refreshCharts() {

    if (!temperatureChart || !humidityChart) {
        return;
    }

    temperatureChart.data.labels =
        [...sensorHistory.labels];

    temperatureChart.data.datasets[0].data =
        [...sensorHistory.temperature];

    temperatureChart.update();

    humidityChart.data.labels =
        [...sensorHistory.labels];

    humidityChart.data.datasets[0].data =
        [...sensorHistory.humidity];

    humidityChart.update();
}


/* =========================================
   9. UPDATE TIME
========================================= */

function updateTime() {

    document.getElementById("current-time").textContent =
        new Date().toLocaleTimeString();
}


/* =========================================
   10. MAIN DASHBOARD FUNCTION
========================================= */

function startSimulation() {

    const data = generateSensorData();

    const risk = calculateRisk(data);

    updateOverview(data, risk);

    updateMonitoringPanels(data, risk);

    updateHistory(data);

    refreshCharts();


    // Record changes in risk condition
    if (risk.level !== previousRisk) {

        addEvent(
            `Risk status changed to ${risk.level}`,
            risk.level
        );

        if (risk.level === "WARNING" ||
            risk.level === "CRITICAL") {

            addAlert(risk.message, risk.level);
        }

        previousRisk = risk.level;
    }


    // Record sensor state changes
    const sensorState = JSON.stringify({
        worker: data.workerPresent,
        vibration: data.vibration,
        gas: data.gasDetected
    });

    if (sensorState !== previousSensorState) {

        addEvent(
            "Sensor conditions updated.",
            "INFO"
        );

        previousSensorState = sensorState;
    }

    console.log("Sensor Data:", data);
    console.log("Risk Assessment:", risk);
}


/* =========================================
   11. START DASHBOARD
========================================= */

initializeCharts();

startSimulation();

setInterval(startSimulation, 3000);

setInterval(updateTime, 1000);
// Simulation scenario controls

document.getElementById("apply-scenario")
    .addEventListener("click", function () {

        selectedScenario =
            document.getElementById("scenario-select").value;

        const messages = {
            random: "Automatic simulation is active.",
            normal: "Testing normal factory conditions.",
            "gas-worker": "Testing gas detection with worker presence.",
            "gas-only": "Testing gas detection without worker presence.",
            "machine-risk": "Testing high temperature with vibration."
        };

        document.getElementById("scenario-message").textContent =
            messages[selectedScenario];

        // Reset previous risk to record the new scenario
        previousRisk = "";

        // Apply the selected scenario immediately
        startSimulation();
    });