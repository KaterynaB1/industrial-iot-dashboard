"use strict";

/* =====================================
   INDUSTRIAL IoT DASHBOARD
   ESP8266 SOFTWARE SIMULATION
===================================== */

// SENSOR LIMITS

const LIMITS = {
    temperature: 100,
    pressure: 10,
    vibration: 10,
    power: 10
};

// INITIAL DEVICE STATE

function createInitialState() {
    return {
        device: "ESP8266",
        connected: true,
        motor: false,
        cooling: false,
        speed: 50,

        sensors: {
            temperature: 25,
            pressure: 5.2,
            vibration: 0.5,
            power: 0
        },

        systemStatus: "Normálny"
    };
}

// INPUT VALIDATION

function validateSpeed(value) {
    const number = Number(value);

    if (!Number.isFinite(number) || number < 0 || number > 100) {
        throw new Error("Neplatná hodnota rýchlosti");
    }

    return number;
}

// MOTOR CONTROL

function setMotor(state, enabled) {
    if (typeof enabled !== "boolean") {
        throw new Error("Neplatný stav motora");
    }

    state.motor = enabled;

    if (!enabled) {
        state.speed = 0;
        state.sensors.power = 0;
    } else if (state.speed === 0) {
        state.speed = 50;
    }

    return state;
}

// COOLING CONTROL

function setCooling(state, enabled) {
    if (typeof enabled !== "boolean") {
        throw new Error("Neplatný stav chladenia");
    }

    state.cooling = enabled;

    return state;
}

// SPEED CONTROL

function setSpeed(state, value) {
    const speed = validateSpeed(value);

    if (!state.motor && speed > 0) {
        throw new Error("Motor musí byť zapnutý");
    }

    state.speed = speed;

    return state;
}

// SENSOR SIMULATION

function simulateSensors(state, random = Math.random) {
    const sensors = state.sensors;

    const randomChange = () => (random() - 0.5) * 2;

    // TEMPERATURE

    if (state.motor) {
        sensors.temperature +=
            0.25 + state.speed * 0.006 + randomChange() * 0.4;
    } else {
        sensors.temperature -= 0.3;
    }

    if (state.cooling) {
        sensors.temperature -= 1.2;
    }

    sensors.temperature = Math.max(
        20,
        Math.min(110, sensors.temperature)
    );

    // PRESSURE

    sensors.pressure += randomChange() * 0.15;

    sensors.pressure = Math.max(
        0,
        Math.min(10, sensors.pressure)
    );

    // VIBRATION

    sensors.vibration = state.motor
        ? 0.5 + state.speed * 0.045 + randomChange() * 0.2
        : 0.2 + Math.abs(randomChange()) * 0.1;

    sensors.vibration = Math.max(
        0,
        Math.min(12, sensors.vibration)
    );

    // POWER

    sensors.power = state.motor
        ? state.speed * 0.08
        : 0;

    sensors.power = Math.max(0, sensors.power);

    return state;
}

// SYSTEM STATUS

function getSystemStatus(state) {
    const s = state.sensors;

    if (
        s.temperature >= LIMITS.temperature ||
        s.pressure >= LIMITS.pressure ||
        s.vibration >= LIMITS.vibration ||
        s.power >= LIMITS.power
    ) {
        return "Kritický";
    }

    if (
        s.temperature >= 80 ||
        s.pressure >= 8 ||
        s.vibration >= 7
    ) {
        return "Varovanie";
    }

    return "Normálny";
}

// JSON DATA

function getDeviceJSON(state) {
    return JSON.stringify({
        device: state.device,
        connected: state.connected,
        motor: state.motor,
        cooling: state.cooling,
        speed: state.speed,
        sensors: state.sensors,
        systemStatus: state.systemStatus
    }, null, 2);
}

// EXPORT FOR TESTS

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        LIMITS,
        createInitialState,
        validateSpeed,
        setMotor,
        setCooling,
        setSpeed,
        simulateSensors,
        getSystemStatus,
        getDeviceJSON
    };
}

// =====================================
// BROWSER INTERFACE
// =====================================

if (typeof document !== "undefined") {

    const state = createInitialState();
    const history = [];

    const $ = (id) => document.getElementById(id);

    // UPDATE TEXT

    function updateElement(id, value) {
        const element = $(id);

        if (element) {
            element.textContent = value;
        }
    }

    // UPDATE PROGRESS BARS

    function updateProgress(id, value, limit) {
        const element = $(id);

        if (element) {
            const percentage = Math.max(
                0,
                Math.min(100, (value / limit) * 100)
            );

            element.style.width = percentage + "%";
        }
    }

    // UPDATE BUTTONS

    function updateControls() {
        const motorButton = $("motorButton");
        const coolingButton = $("coolingButton");

        motorButton.textContent = state.motor
            ? "VYPNÚŤ"
            : "ZAPNÚŤ";

        motorButton.classList.toggle("active", state.motor);

        coolingButton.textContent = state.cooling
            ? "VYPNÚŤ"
            : "ZAPNÚŤ";

        coolingButton.classList.toggle("active", state.cooling);

        updateElement(
            "motorStatus",
            state.motor ? "Zapnutý" : "Vypnutý"
        );

        $("motorStatus").classList.toggle("active", state.motor);

        updateElement(
            "coolingStatus",
            state.cooling ? "Zapnutý" : "Vypnutý"
        );

        $("coolingStatus").classList.toggle("active", state.cooling);

        $("speedSlider").value = state.speed;

        updateElement("speedValue", state.speed);
    }

    // UPDATE SENSORS

    function updateSensors() {
        const s = state.sensors;

        updateElement("temperature", s.temperature.toFixed(1));
        updateElement("pressure", s.pressure.toFixed(1));
        updateElement("vibration", s.vibration.toFixed(1));
        updateElement("power", s.power.toFixed(1));

        updateProgress("temperatureBar", s.temperature, 100);
        updateProgress("pressureBar", s.pressure, 10);
        updateProgress("vibrationBar", s.vibration, 10);
        updateProgress("powerBar", s.power, 10);
    }

    // SYSTEM STATUS

    function updateStatus() {
        state.systemStatus = getSystemStatus(state);

        updateElement("systemStatus", state.systemStatus);

        const color =
            state.systemStatus === "Kritický" ? "#ef4444" :
            state.systemStatus === "Varovanie" ? "#f59e0b" :
            "#22c55e";

        $("machineStatus").textContent = state.motor
            ? "Zariadenie v prevádzke"
            : "Zariadenie pripravené";

        $("machineStatus").style.color = color;
        $("systemStatus").style.color = color;
    }

    // ALERTS

    function updateAlerts() {
        const alerts = $("alerts");
        const s = state.sensors;

        const messages = [];

        if (s.temperature >= 100) {
            messages.push("Kritická teplota motora!");
        } else if (s.temperature >= 80) {
            messages.push("Zvýšená teplota motora.");
        }

        if (s.pressure >= 10) {
            messages.push("Kritický tlak v systéme!");
        } else if (s.pressure >= 8) {
            messages.push("Zvýšený tlak v systéme.");
        }

        if (s.vibration >= 10) {
            messages.push("Kritické vibrácie motora!");
        } else if (s.vibration >= 7) {
            messages.push("Zvýšené vibrácie motora.");
        }

        if (messages.length === 0) {
            alerts.innerHTML =
                '<p class="normal-alert">Systém pracuje normálne.</p>';
        } else {
            alerts.innerHTML = messages.map(message => {
                const critical = message.startsWith("Kritický");

                return `<p class="${critical ? "danger-alert" : "warning-alert"}">${message}</p>`;
            }).join("");
        }
    }

    // TEMPERATURE CHART

    function drawChart() {
        const canvas = $("temperatureChart");
        const ctx = canvas.getContext("2d");

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        const dpr = window.devicePixelRatio || 1;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);

        const padding = 30;
        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;

        // GRID

        ctx.strokeStyle = "#303a45";
        ctx.lineWidth = 1;

        for (let i = 0; i <= 4; i++) {
            const y = padding + (chartHeight / 4) * i;

            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        }

        if (history.length < 2) return;

        // LINE

        ctx.beginPath();

        history.forEach((value, index) => {
            const x = padding +
                (index / (history.length - 1)) * chartWidth;

            const y = padding + chartHeight -
                (Math.min(value, 110) / 110) * chartHeight;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // LAST POINT

        const last = history[history.length - 1];

        const lastX = padding + chartWidth;
        const lastY = padding + chartHeight -
            (Math.min(last, 110) / 110) * chartHeight;

        ctx.beginPath();
        ctx.arc(lastX, lastY, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#f59e0b";
        ctx.fill();
    }

    // JSON AND TIME

    function updateInformation() {
        updateElement("jsonOutput", getDeviceJSON(state));

        updateElement(
            "lastUpdate",
            new Date().toLocaleTimeString("sk-SK")
        );
    }

    // FULL DASHBOARD UPDATE

    function render() {
        updateControls();
        updateSensors();
        updateStatus();
        updateAlerts();
        updateInformation();
        drawChart();
    }

    // MOTOR BUTTON

    $("motorButton").addEventListener("click", () => {
        setMotor(state, !state.motor);
        render();
    });

    // COOLING BUTTON

    $("coolingButton").addEventListener("click", () => {
        setCooling(state, !state.cooling);
        render();
    });

    // SPEED SLIDER

    $("speedSlider").addEventListener("input", (event) => {
        const value = Number(event.target.value);

        try {
            setSpeed(state, value);
            render();
        } catch (error) {
            event.target.value = state.speed;
        }
    });

    // AUTOMATIC SENSOR UPDATE

    function updateSimulation() {
        simulateSensors(state);

        history.push(state.sensors.temperature);

        if (history.length > 30) {
            history.shift();
        }

        render();
    }

    // INITIALIZATION

    render();

    window.addEventListener("resize", drawChart);

    setInterval(updateSimulation, 2000);
}
