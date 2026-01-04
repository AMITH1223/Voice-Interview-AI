Ultra-Lightweight Client-Side Voice Interview AI

A fully client-side, offline-capable AI system that generates real-time interview summaries and contextual filler phrases directly in the browser using ONNX + WebAssembly (WASM).

This project is designed to meet strict constraints:
- Model size ≤ 30MB
- Inference latency < 50ms
- No backend / no cloud calls
- Runs entirely in the browser


Objective

Enhance automated voice interviews by:
- Generating live summaries while the user speaks
- Detecting speech pauses
- Inserting context-aware filler phrases using the same TTS output


Architecture Overview

