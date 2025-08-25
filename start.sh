#!/bin/bash
# Start the backend server
cd server && node index.js &
SERVER_PID=$!

# Wait for server to start
sleep 3

# Start the frontend
cd ../client && npx vite --host 0.0.0.0 --port 5000 &
CLIENT_PID=$!

echo "🚀 Backend running on http://localhost:3001"
echo "🎮 Frontend running on http://localhost:5000"
echo "Server PID: $SERVER_PID, Client PID: $CLIENT_PID"

# Keep script running
wait