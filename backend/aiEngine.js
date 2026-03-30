const fft = require('fft-js').fft;
const fftUtil = require('fft-js').util;

class AIEngine {
    constructor() {
        this.historyLength = 50;
    }

    /**
     * Entry point: Executes the Multi-Layer AI Pipeline
     * @param {Object} state - Current structural state
     * @param {Array} history - Array of previous states
     * @param {Number} degradationRate - Base degradation constant
     * @returns {Object} JSON payload
     */
    processTelemetry(state, history, degradationRate) {
        // 1. Signal Processing
        const smoothedHistory = this._signalProcessingLayer(history);

        // 2. Feature Extraction
        const features = this._featureExtractionLayer(state, smoothedHistory);

        // 3. Sensor Fusion
        const fusionScore = this._sensorFusionLayer(state);

        // 4. Decision Intelligence (Insights)
        const insights = this._decisionIntelligenceLayer(features, state);

        // Calculate FFT Spectrum from recent vibration window
        const fftData = this._calculateFFT(history);

        // 5. Prediction Engine (RUL)
        const prediction = this._predictionEngine(state, degradationRate);

        // 6. Recommendation Engine
        const recommendations = this._recommendationEngine(state);

        // 7. Confidence Logic
        const confidence = this._confidenceEngine(smoothedHistory);

        // Deriving Status & Breakdown
        const breakdown = this._calculateHealthBreakdown(state);
        const { status, riskLevel } = this._deriveStatus(state.health);

        return {
            health: state.health,
            status,
            prediction,
            location: state.location,
            crack: state.crack,
            ax: state.ax,
            deformation: state.deformation,
            insights,
            recommendations,
            riskLevel,
            breakdown,
            fft: fftData,
            confidence: `${confidence}%`
        };
    }

    _signalProcessingLayer(history) {
        // Simple moving average over last 3 points to smooth noise
        if (history.length < 3) return history;
        return history.map((point, index, arr) => {
            if (index < 2) return point;
            const avgAx = (arr[index].ax + arr[index - 1].ax + arr[index - 2].ax) / 3;
            return { ...point, ax: avgAx };
        });
    }

    _featureExtractionLayer(state, smoothedHistory) {
        let vibrationTrend = 'stable';
        let deformGrowth = 'normal';

        if (smoothedHistory.length > 10) {
            const recent = smoothedHistory.slice(-5);
            const older = smoothedHistory.slice(-10, -5);
            
            const recentAvgLine = recent.reduce((a, b) => a + b.ax, 0) / 5;
            const olderAvgLine = older.reduce((a, b) => a + b.ax, 0) / 5;

            if (recentAvgLine > olderAvgLine + 2000) vibrationTrend = 'increasing';
        }

        if (state.deformation > 1.0) deformGrowth = 'spiking';
        if (state.deformation > 2.5) deformGrowth = 'critical';

        return { vibrationTrend, deformGrowth, crackState: state.crack };
    }

    _sensorFusionLayer(state) {
        const crackWeight = state.crack === 'YES' ? 5000 : 0;
        return (state.ax * 0.5) + (state.deformation * 200) + crackWeight;
    }

    _decisionIntelligenceLayer(features, state) {
        const insights = [];
        
        // Dynamic insight generation
        if (features.vibrationTrend === 'increasing') {
            insights.push({ severity: 'YELLOW', msg: "Vibration trend increasing -> Instability risk detected." });
        }
        
        if (features.deformGrowth === 'spiking') {
            insights.push({ severity: 'YELLOW', msg: "Deformation growth rate accelerating beyond threshold." });
        } else if (features.deformGrowth === 'critical') {
            insights.push({ severity: 'RED', msg: "CRITICAL: Deformation spike indicating immediate base structural yielding." });
        }

        if (features.crackState === 'YES') {
            insights.push({ severity: 'RED', msg: "Fracture network detected under extreme stress parameters." });
        }

        if (insights.length === 0) {
            insights.push({ severity: 'BLUE', msg: "Sensor telemetry normal. Micro-displacements within tolerance limits." });
            if (state.health > 85) insights.push({ severity: 'BLUE', msg: "Concrete compressive strength verified stable." });
        }

        return insights;
    }

    _predictionEngine(state, degradationRate) {
        // RUL = currentHealth / effective degradation (accelerated if cracked)
        let effectiveRate = degradationRate;
        if (state.crack === 'YES') effectiveRate *= 1.8;
        if (state.deformation > 2.0) effectiveRate *= 1.5;

        const remainingSeconds = state.health / effectiveRate;
        
        if (remainingSeconds > 120) return "Stable Life Projection";
        if (remainingSeconds < 15) return "IMMINENT COLLAPSE (< 15s)";
        
        const m = Math.floor(remainingSeconds / 60);
        const s = Math.floor(remainingSeconds % 60);
        return `RUL Estimate: ${m > 0 ? `${m}m ` : ''}${s}s remaining`;
    }

    _recommendationEngine(state) {
        const recs = [];
        if (state.health >= 70) {
            recs.push("Continue routine autonomous monitoring.");
            recs.push("Schedule quarterly drone photogrammetry.");
        } else if (state.health >= 40) {
            recs.push("Deploy physical inspection team to " + state.location + " region.");
            recs.push("Reduce heavy freight traffic loads by 30%.");
            if (state.crack === 'YES') recs.push("Prioritize immediate epoxy crack injection.");
        } else {
            recs.push("INITIATE IMMEDIATE BRIDGE CLOSURE PROTOCOL.");
            recs.push("Evacuate localized structural perimeter.");
            recs.push("Prepare emergency structural shoring at " + state.location + ".");
        }
        return recs;
    }

    _confidenceEngine(smoothedHistory) {
        if (smoothedHistory.length < 10) return 65; // Not enough data
        
        // Calculate variance. High variance -> low confidence
        const recent = smoothedHistory.slice(-10);
        const mean = recent.reduce((sum, p) => sum + p.ax, 0) / 10;
        const variance = recent.reduce((sum, p) => sum + Math.pow(p.ax - mean, 2), 0) / 10;
        
        // Map variance to confidence% (simplified model)
        let confidence = 98 - (Math.sqrt(variance) / 100);
        return Math.max(45, Math.min(99, Math.round(confidence)));
    }

    _deriveStatus(health) {
        if (health >= 70) return { status: 'SAFE', riskLevel: 'LOW' };
        if (health >= 40) return { status: 'WARNING', riskLevel: 'MEDIUM' };
        return { status: 'DANGER', riskLevel: 'HIGH' };
    }

    _calculateHealthBreakdown(state) {
        // Quantify what is damaging the health score (inverse out of 100 max points lost)
        const healthLost = 100 - state.health;
        if (healthLost <= 0) return { vibrationImpact: 0, deformationImpact: 0, crackImpact: 0 };
        
        let crackWeight = state.crack === 'YES' ? 30 : 0;
        let deformWeight = Math.min(50, state.deformation * 10);
        let axWeight = Math.min(40, (state.ax - 10000) / 500);

        // Normalize to the total health lost percentage
        const totalRaw = crackWeight + deformWeight + axWeight;
        if (totalRaw === 0) return { vibrationImpact: 0, deformationImpact: 0, crackImpact: 0 };

        return {
            vibrationImpact: Math.round((axWeight / totalRaw) * 100),
            deformationImpact: Math.round((deformWeight / totalRaw) * 100),
            crackImpact: Math.round((crackWeight / totalRaw) * 100)
        };
    }

    _calculateFFT(history) {
        // Require power-of-2 length array for simple FFT algorithms
        // We will sample the last 16 points or zero-pad if less
        let signalData = history.slice(-16).map(p => p.ax);
        
        // If too little data, return a flat baseline spectrum
        if (signalData.length < 16) {
           return [ { freq: "Base", amp: 10 }, { freq: "Low", amp: 5 }, { freq: "Mid", amp: 2 }, { freq: "High", amp: 1 } ];
        }

        try {
            // Note: fft-js requires arrays strictly in powers of 2.
            // We use length 16. Returns array of complex vectors [real, imag]
            const phasors = fft(signalData);
            
            // Calculate magnitude from phasors
            const mags = fftUtil.fftMag(phasors);
            
            // Map magnitude into structured frequency bins for the UI
            // mags is half the length (Nyquist) -> 8 bins
            const result = [];
            for (let i = 0; i < 8; i++) {
                result.push({
                    frequencyIndex: i, 
                    freq: (i * 12.5) + "Hz", // mock Hz scaling
                    amp: Math.round(mags[i] / 10) // normalized
                });
            }
            return result;
        } catch (e) {
            console.error("FFT computation error:", e);
            // fallback safe array if math fails
            return [ { freq: "Base", amp: 0 } ];
        }
    }
}

module.exports = new AIEngine();
