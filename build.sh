#!/bin/sh
# Rebuild the crypto data indexes (signals.json, moments.json, ...). Pages serves the files as they are.

node @scripts/generate_index.js
