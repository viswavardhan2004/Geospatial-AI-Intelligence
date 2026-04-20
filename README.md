# Geospatial Intelligence Systems

This workspace contains two interconnected geospatial intelligence applications built with modern full-stack technologies.

## Project 1: Multi-Source Intelligence Fusion Dashboard
A real-time platform for aggregating and visualizing OSINT, HUMINT, and IMINT data.

### Tech Stack
- **Frontend**: React (Vite), Redux Toolkit, Leaflet.js, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **Storage**: AWS S3 (via SDK v2)
- **Processing**: Sharp (Images), Papa Parse (CSV), ExcelJS (Excel)

### Key Features
- **Unified Intelligence Map**: Cluster-based visualization of multiple intel sources.
- **Data Ingestion**: Manual OSINT entry, CSV/Excel/JSON HUMINT uploads, and JPEG IMINT processing.
- **S3 Integration**: Automated thumbnail generation and signed URL access for imagery.
- **Real-time**: Socket.io integration readiness.

### Setup
1. `cd fusion-dashboard/server` -> `npm install` -> `cp .env.example .env` -> `npm run dev`
2. `cd fusion-dashboard/client` -> `npm install` -> `cp .env.example .env` -> `npm run dev`

---

## Project 2: Predictive Urban Growth Modeling
A data-driven platform for real estate forecasting based on municipal infrastructure and market trends.

### Tech Stack
- **Frontend**: React (Vite), Leaflet.heat, Chart.js, Tailwind CSS
- **Backend**: Python Flask, PostgreSQL + PostGIS, SQLAlchemy
- **Analytics**: Facebook Prophet (Time-series), Pandas, Scikit-learn
- **Scraping**: BeautifulSoup4, Selenium

### Key Features
- **Growth Velocity Score**: Algorithm-based scoring of urban expansion zones.
- **Infrastructure Tracking**: Scrapers for municipal tenders and development projects.
- **Price Forecasting**: Prophet-powered real estate price predictions (24-60 months).
- **Interactive Heatmap**: High-intensity visualization of growth vectors.

### Setup
1. `cd urban-modeling/backend` -> `pip install -r requirements.txt` -> `python app.py`
2. `cd urban-modeling/frontend` -> `npm install` -> `npm run dev`

---

## Implementation Status
- [x] Phase 1: Initialization & Structure (Both Projects)
- [x] Phase 2: Backend API & Scrapers
- [x] Phase 3: Database & Models (Mongo/PostGIS)
- [x] Phase 4: Frontend Map & Data Visualization
- [x] Phase 5: Integration & Polish

**Note**: External services like MongoDB, AWS S3, and PostgreSQL require active instances and environmental configuration to be fully functional.
