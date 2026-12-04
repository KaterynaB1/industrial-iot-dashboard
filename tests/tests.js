"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
    createInitialState,
    setMotor,
    setCooling,
    setSpeed,
    validateSpeed,
    simulateSensors,
    getSystemStatus,
    getDeviceJSON
} = require("../data/script.js");

// TEST 1: MOTOR ON

test("Motor can be switched on", () => {
    const state = createInitialState();

    setMotor(state, true);

    assert.equal(state.motor, true);
});

// TEST 2: MOTOR OFF

test("Motor can be switched off", () => {
    const state = createInitialState();

    setMotor(state, true);
    setMotor(state, false);

    assert.equal(state.motor, false);
    assert.equal(state.speed, 0);
});

// TEST 3: COOLING SYSTEM

test("Cooling system can be activated", () => {
    const state = createInitialState();

    setCooling(state, true);

    assert.equal(state.cooling, true);
});

// TEST 4: SPEED CONTROL

test("Motor speed can be changed", () => {
    const state = createInitialState();

    setMotor(state, true);
    setSpeed(state, 75);

    assert.equal(state.speed, 75);
});

// TEST 5: INVALID INPUT

test("Invalid speed values are rejected", () => {
    assert.throws(() => validateSpeed(-10));
    assert.throws(() => validateSpeed(120));
    assert.throws(() => validateSpeed("abc"));
});

// TEST 6: SENSOR SIMULATION

test("Sensor values are updated by simulation", () => {
    const state = createInitialState();

    setMotor(state, true);
    setSpeed(state, 80);

    const oldPower = state.sensors.power;

    simulateSensors(state, () => 0.5);

    assert.notEqual(state.sensors.power, oldPower);
    assert.ok(state.sensors.temperature >= 20);
});

// TEST 7: JSON FORMAT

test("Device state is correctly converted to JSON", () => {
    const state = createInitialState();

    const json = getDeviceJSON(state);
    const parsed = JSON.parse(json);

    assert.equal(parsed.device, "ESP8266");
    assert.equal(parsed.motor, false);
    assert.equal(parsed.connected, true);

    assert.ok(
        parsed.sensors.temperature !== undefined
    );
});

// TEST 8: CRITICAL TEMPERATURE

test("Critical temperature changes system status", () => {
    const state = createInitialState();

    state.sensors.temperature = 105;

    assert.equal(
        getSystemStatus(state),
        "Kritický"
    );
});
