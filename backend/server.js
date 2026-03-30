const express = require('express');
const cors = require('cors');
const aiEngine = require('./aiEngine');

const app = express();
app.use(cors());

// Internal state management
let state = {
    health: 100,
    ax: 10000,
    deformation: 0.05,
    crack: 'NO',
    location: 'TOP'
};

let history = []; // Keep last 50 states
const BASE_DEGRADATION = 0.5;

function simulateTelemetry() {
    // 1. Health decreases gradually and non-linearly
    // Accelerates as health gets lower
    const currentDecay = BASE_DEGRADATION + (Math.random() * (100 - state.health) / 50);
    state.health -= currentDecay;
    
    // Auto-Reset loop for the demo when health critically fails
    if (state.health <= 0) {
        console.log("CRITICAL FAILURE SIMULATED. Resetting demo environment...");
        state.health = 100;
        state.ax = 10000;
        state.deformation = 0.05;
        state.crack = 'NO';
        state.location = 'TOP';
        history = []; // Clear for new loop
    }

    // 2. Vibration increases as health decreases
    const noise = (Math.random() - 0.5) * 800;
    state.ax = 10000 + ((100 - state.health) * 200) + noise;

    // 3. Deformation increases exponentially
    state.deformation = 0.05 + Math.pow((100 - state.health) / 25, 2.5);

    // 4. Crack and Location mapping
    if (state.health < 80 && state.health >= 50) {
        state.location = 'MIDDLE';
    } else if (state.health < 50) {
        state.location = 'BASE';
    } else {
        state.location = 'TOP';
    }

    // Cracks form at advanced degradation
    if (state.health <= 45 && Math.random() > 0.4) {
        state.crack = 'YES';
        // Sudden anomaly failure event randomly injected
        if (Math.random() > 0.8) {
            state.ax += 3000; // massive spike
            state.deformation += 0.5;
        }
    } else if (state.health > 45) {
        state.crack = 'NO';
    }

    // Push to history
    history.push({ 
        ax: state.ax, 
        deformation: state.deformation,
        time: Date.now() 
    });
    if (history.length > 50) history.shift();
}

// Start simulation loop independently of HTTP requests
setInterval(simulateTelemetry, 1000);

app.get('/data', (req, res) => {
    // Process the current active state through the robust AI pipeline
    const payload = aiEngine.processTelemetry(state, history, BASE_DEGRADATION);
    res.json(payload);
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`AI Engineering Backend running on port ${PORT}...`);
});
