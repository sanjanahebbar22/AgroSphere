# AgroSphere Startup Guide

If you turn off your computer or close your terminals, the `localhost` servers will shut down. 
To start the application back up for your hackathon presentation, follow these exact steps:

### Step 1: Start the Backend Server (Database & Auth Mock)
1. Open a new Terminal (or Command Prompt / PowerShell).
2. Navigate to your backend folder by running this command:
   ```bash
   cd "C:\Users\SANJANA HEBBAR K M\.gemini\antigravity\scratch\AgroSphere\backend"
   ```
3. Start the server by running:
   ```bash
   node server.js
   ```
   *(You should see "Server running on port 5000")*
   **Keep this terminal window open!**

### Step 2: Start the Frontend Server (The Visual Website & UI)
1. Open a **SECOND**, separate Terminal window.
2. Navigate to your frontend folder by running this command:
   ```bash
   cd "C:\Users\SANJANA HEBBAR K M\.gemini\antigravity\scratch\AgroSphere\frontend"
   ```
3. Start the React development environment:
   ```bash
   npm run dev
   ```
   **Keep this terminal window open!**

### Step 3: Open the Website
Once both terminals are running, open your Google Chrome browser and go to:
**http://localhost:5173**

You are now ready to present!
