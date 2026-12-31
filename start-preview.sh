#!/usr/bin/env bash
# Starts a local preview server for Solenne Tarot on port 8080
cd "$(dirname "$0")"
echo "Serving Solenne Tarot at http://localhost:8080  (Ctrl+C to stop)"
exec python3 -m http.server 8080 --bind 0.0.0.0
