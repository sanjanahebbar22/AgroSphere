# 🌱 AgroSphere

### AI-Driven Satellite-Based Crop Monitoring System

AgroSphere is a prototype agricultural monitoring platform designed to bring farm information and agricultural support tools together in one interface. It provides separate views for farmers, policymakers, and system administrators, with features for viewing crop-health indicators, exploring map imagery, trying a sample crop-diagnosis workflow, accessing a multilingual chat/voice interface, and reviewing regional summaries.

> **Project status and accuracy note:** This repository contains a working UI prototype with a lightweight Express backend and demonstration/mock data. The current code does **not** connect to a trained crop-disease AI model, a live satellite NDVI/EVI processing pipeline, a production weather service, or a persistent user database. Some screens display sample values and simulated responses. Please treat the diagnosis, health metrics, alerts, and regional figures as demonstrations—not verified agricultural advice or live measurements.

---

## Contents

- [What AgroSphere Does](#what-agrosphere-does)
- [Who Can Use It](#who-can-use-it)
- [Features](#features)
- [How to Use the Application](#how-to-use-the-application)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Installation and Setup](#installation-and-setup)
- [Run AgroSphere](#run-agrosphere)
- [Backend API Endpoints](#backend-api-endpoints)
- [Current Prototype Limitations](#current-prototype-limitations)
- [Troubleshooting](#troubleshooting)
- [Contributors](#contributors)

---

## What AgroSphere Does

Agricultural decisions depend on timely information about crop conditions, field locations, weather-related alerts, and regional trends. AgroSphere brings several such workflows into a single web interface.

The prototype is intended to demonstrate how digital maps, crop-health indicators, image-upload workflows, multilingual interaction, and role-based dashboards could support farmers and agricultural decision-makers.

## Who Can Use It?

The sign-in screen provides three role options:

| Role | Intended use |
|---|---|
| **Farmer** | View a farm overview, explore a map around a searched location, try the sample crop-diagnosis workflow, use the chat/voice interface, and view alerts. |
| **Policymaker** | View sample regional summaries, yield forecasts, water-stress indicators, sample SOS alerts, and download a CSV report. |
| **System Admin** | View a sample system overview, illustrative traffic and login information, system-log entries, and AI-model information screens. |

The role selection controls which dashboard is displayed in the current prototype. It is not production-grade role authorization.

## Features

### Farmer Portal

- **Overview:** Displays a sample NDVI value, crop-health status, recommendation, and weather alert retrieved from the backend demo endpoint.
- **Crop Health Map:** Lets the user search for a place and view map imagery with a marker and highlighted circular area. Location search uses the OpenStreetMap Nominatim geocoding service; map tiles are provided by Esri.
- **AI Diagnosis Demo:** Lets the user select a leaf image and enter a field location. The current implementation displays a simulated diagnosis result after a short delay. The selected image is previewed in the browser; it is not sent to a trained model by the current backend.
- **Chat and Voice Assistant Demo:** Provides English, Kannada, and Hindi interface options. Voice input uses the browser's Speech Recognition capability when supported. Chat replies are simple predefined responses for water- and weather-related questions, not responses from a connected AI/NLP service.
- **Alerts:** Displays sample weather and crop-health alerts.

### Policymaker Portal

- **Overview:** Displays illustrative regional and aggregate figures.
- **Yield Forecasting:** Shows sample regional crop-health and yield values.
- **Resources:** Shows sample water-stress indicators by region.
- **SOS Alerts:** Displays example farmer emergency reports.
- **Reports:** Downloads the displayed regional sample data as a CSV file.

### System Admin Portal

- **Overview & Traffic:** Displays illustrative user, visitor, and API-call metrics, plus sample recent-login records.
- **System Logs:** Shows demonstration log entries, including simulated entries added in the browser.
- **AI Models:** Provides the model-information area of the admin interface.

> Figures and log entries shown in the admin and policymaker dashboards are hard-coded demonstration data in the current source code. They are not live production analytics.

---

## How to Use the Application

### 1. Open the application

Start the backend and frontend using the instructions in [Run AgroSphere](#run-agrosphere), then open `http://localhost:5173` in a browser.

### 2. Explore the landing page

Use the navigation links to read the About and Features sections. Select **Sign In** to reach the access form.

### 3. Select a role and sign in

Choose **Farmer**, **Policymaker**, or **System Admin**, enter an email and password, and select **Login Securely**.

For this prototype, the backend login route accepts the submitted credentials without checking a stored password. The backend has an in-memory mock user list, and the frontend also has a fallback demo path. Do not use real or reused passwords, and do not treat this sign-in flow as secure account authentication.

### 4. Try the Farmer Portal

- Open **Overview** to see the sample crop-health summary.
- Open **Crop Health**, enter a location (for example, Mysuru, Karnataka), and select **Locate Area**. The map will move to the searched location if geocoding succeeds.
- Open **AI Diagnosis**, enter a field location, choose a leaf image, and select **Diagnose Locally**. The current result is simulated and does not represent a genuine image-based diagnosis.
- Open **Bot & Voice**, choose English, Kannada, or Hindi, then type a question or use the microphone if your browser supports speech recognition and microphone access is allowed.
- Open **Alerts** to view the sample alert cards.

### 5. Try the Policymaker Portal

Use the sidebar to explore **Overview**, **Yield Forecasting**, **Resources**, and **SOS Alerts**. Open **Reports** and select **Download Full CSV Report** to download the sample regional data.

### 6. Try the System Admin Portal

Use **Overview & Traffic**, **System Logs**, and **AI Models** to explore the administrator interface. The displayed metrics and log entries are sample UI data.

### 7. Sign out

Select **Sign Out** in the dashboard sidebar to return to the landing page.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, HTML, CSS |
| Frontend tooling | Vite |
| UI animation | Framer Motion |
| Maps | React Leaflet, Leaflet, Esri World Imagery tiles |
| Location search | OpenStreetMap Nominatim |
| Charts | Recharts |
| Backend | Node.js, Express |
| Middleware/utilities | CORS, dotenv |
| Listed backend packages | JSON Web Token package, Multer |

The presence of a package in the dependency list does not necessarily mean it is currently used to provide a complete production feature.

## Project Structure

```text
AgroSphere/
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── FarmerDashboard.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   └── PolicyDashboard.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── STARTUP_GUIDE.md
```

## Requirements

Install the following before running the project:

- Node.js (a current LTS release is recommended)
- npm (included with Node.js)
- A modern web browser such as Google Chrome or Microsoft Edge
- Internet access for external map tiles and location search

Check your installations:

```bash
node --version
npm --version
```

## Installation and Setup

Download or clone the repository:

```bash
git clone https://github.com/sanjanahebbar22/AgroSphere.git
cd AgroSphere
```

Install backend dependencies:

```bash
cd backend
npm install
```

Open a **second terminal** from the project root and install frontend dependencies:

```bash
cd frontend
npm install
```

## Run AgroSphere

Run the backend and frontend in two separate terminals. Keep both terminals open while using the application.

### Terminal 1 — Backend

From the project root:

```bash
cd backend
npm start
```

The backend listens on port `5000` by default. A successful start prints:

```text
Server running on port 5000
```

### Terminal 2 — Frontend

From the project root:

```bash
cd frontend
npm run dev
```

Vite displays the local development URL. By default, it is:

```text
http://localhost:5173
```

Open that address in your browser.

To stop either server, focus its terminal and press `Ctrl + C`.

---

## Backend API Endpoints

The Express server currently exposes these demo endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/` | Returns a welcome message for the AgroSphere API. |
| `POST` | `/api/auth/register` | Adds a user to the server's temporary in-memory array and returns a mock token. |
| `POST` | `/api/auth/login` | Returns a mock login response; it does not validate a stored password. |
| `GET` | `/api/farmer/stats` | Returns sample NDVI, health status, recommendation, and weather-alert values. |
| `POST` | `/api/ai/diagnose` | Returns a fixed sample diagnosis after a delay; it does not run an AI model. |

The current frontend diagnosis widget uses a local simulated result rather than sending the selected image to the `/api/ai/diagnose` endpoint.

## Current Prototype Limitations

This repository is a prototype/demo and should not be represented as a fully operational agricultural decision-support service yet.

- User accounts are held in server memory and are lost when the backend restarts.
- Login does not verify passwords; authentication and role authorization need to be implemented securely before public use.
- The JWT package is listed as a dependency, but the current server returns a fixed mock token.
- Crop-health and NDVI values are sample values, not calculated from satellite imagery.
- The map displays Esri imagery and a searched location; it does not currently calculate NDVI/EVI overlays from satellite data.
- The crop diagnosis result is simulated; no trained disease-detection model is connected.
- Weather alerts, regional yield figures, water-stress indicators, traffic metrics, login records, and several logs are demonstration data.
- The chat assistant uses simple keyword-based responses. Browser speech recognition availability depends on the browser and its permissions.
- The frontend currently calls the backend at `http://localhost:5000`; deployment requires configuring the API base URL for the hosted backend and enabling appropriate CORS settings.
- Do not enter real personal information, sensitive farm records, or real passwords into this demo.

## Troubleshooting

**The frontend does not open**

- Confirm that `npm install` completed inside `frontend`.
- Run `npm run dev` from the `frontend` directory.
- Open the exact local URL printed by Vite.

**The dashboard cannot reach the backend**

- Confirm that the backend terminal shows `Server running on port 5000`.
- Check that port `5000` is not being used by another process.
- The current frontend expects the backend at `http://localhost:5000`.

**The map does not load or a location cannot be found**

- Check your internet connection.
- Try a more specific location name.
- External geocoding and map-tile services may be temporarily unavailable or subject to their own usage policies.

**The microphone does not work**

- Use a browser that supports the Web Speech Recognition API.
- Allow microphone access when prompted.
- If speech recognition is unsupported, use the text chat input.

---

## Contributors

- **Hemanth Gowda S B** — Project Lead & AI Engineer
- **Sanjana Hebbar K M** — Frontend Architect & Backend Framework
- **Karthik Reddy** —  Data Specialist

---

## Repository

[https://github.com/sanjanahebbar22/AgroSphere](https://github.com/sanjanahebbar22/AgroSphere)

---

*AgroSphere — Exploring smarter, more informed agriculture through digital tools.*
