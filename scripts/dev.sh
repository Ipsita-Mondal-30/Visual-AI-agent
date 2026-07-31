#!/bin/bash

# Development helper script
# Starts both backend and extension in development mode

echo "🚀 Starting Visual AI Agent in development mode..."
echo ""

# Check if tmux is available
if command -v tmux &> /dev/null; then
    echo "Using tmux for split terminal..."
    
    # Create new tmux session
    tmux new-session -d -s visual-ai-agent
    
    # Split window
    tmux split-window -h
    
    # Backend in left pane
    tmux select-pane -t 0
    tmux send-keys "cd backend && npm run dev" C-m
    
    # Extension in right pane
    tmux select-pane -t 1
    tmux send-keys "cd extension && npm run dev" C-m
    
    # Attach to session
    tmux attach-session -t visual-ai-agent
else
    echo "Starting backend..."
    cd backend
    npm run dev &
    BACKEND_PID=$!
    
    cd ..
    
    echo "Starting extension build watcher..."
    cd extension
    npm run dev &
    EXTENSION_PID=$!
    
    echo ""
    echo "✅ Services started!"
    echo "Backend PID: $BACKEND_PID"
    echo "Extension PID: $EXTENSION_PID"
    echo ""
    echo "Press Ctrl+C to stop all services"
    
    # Wait for Ctrl+C
    trap "kill $BACKEND_PID $EXTENSION_PID; exit" INT
    wait
fi
