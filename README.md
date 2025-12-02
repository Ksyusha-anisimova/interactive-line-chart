# **Interactive Line Chart — Test Assignment**

An interactive chart for visualizing A/B test statistics, built with **React + TypeScript**.  
Custom Webpack 5 configuration, no CRA or UI frameworks.

Supports day/week aggregation, variation toggling, panning, zoom selection, PNG export, and light/dark theme.

---

## **Setup**

1. Clone the repository:

git clone git@github.com
:Ksyusha-anisimova/interactive-line-chart.git


2. Install dependencies:

npm install

3. Start the development server:

npm start

Local server:  
http://localhost:3000/

4. Build production version:

npm run build

5. Deploy to GitHub Pages:

npm run deploy

---

## **Notes**

The dataset (`data.json`) is stored in plain form because this is a test task.  
In a real application, data should be fetched from an API and not bundled.

---

## **Features**

- Day / Week mode
- Variation selection (Original, A, B, C)
- Mouse panning with inertia
- Range selection zoom
- Reset Zoom
- Light / Dark theme switch
- PNG export (theme-aware)
- Responsive layout
