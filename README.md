# BloomWatch - Interactive Vegetation Bloom Monitoring

A comprehensive web application for monitoring and visualizing vegetation bloom data using interactive maps, time series analysis, and real-time data visualization.

## 🌱 Features

- **Interactive Global Map**: Real-time vegetation bloom visualization using Leaflet.js
- **Time Series Analysis**: Animated time slider for seasonal/annual bloom changes
- **Trend Charts**: D3.js-powered charts showing NDVI/EVI trends
- **Regional Insights**: Detailed analytics for different geographic regions
- **Responsive Design**: Modern UI with Tailwind CSS and Framer Motion animations
- **RESTful API**: Flask backend with comprehensive data endpoints

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.8+ and pip
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BloomWatch
   ```

2. **Quick Setup (Windows)**
   ```bash
   setup.bat
   start.bat
   ```

3. **Manual Setup**
   ```bash
   # Install frontend dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   pip install -r requirements.txt
   cd ..
   
   # Start backend server (Terminal 1)
   npm run backend
   # or
   cd backend && python app.py
   
   # Start frontend server (Terminal 2)
   npm run dev
   ```

4. **Open your browser**
   - **Landing Page**: http://localhost:3000 (HTML landing page)
   - **Dashboard**: http://localhost:3000/dashboard (Interactive dashboard)
   - **Backend API**: http://localhost:5000

## 📁 Project Structure

```
BloomWatch/
├── app/                          # Next.js app directory
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   └── dashboard/               # Dashboard pages
├── components/                   # React components
│   ├── LandingPage.tsx          # Original landing page
│   ├── InteractiveMap.tsx        # Leaflet map component
│   ├── TimeSlider.tsx           # Time series slider
│   └── TrendCharts.tsx          # D3.js charts
├── lib/                         # Utilities and services
│   └── api.ts                   # API service layer
├── backend/                     # Flask backend
│   ├── app.py                   # Main Flask application
│   └── requirements.txt         # Python dependencies
├── public/                      # Static assets
├── package.json                 # Node.js dependencies
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS config
└── README.md                   # This file
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Leaflet.js** - Interactive maps
- **D3.js** - Data visualization
- **React Leaflet** - React integration for Leaflet
- **Axios** - HTTP client

### Backend
- **Flask** - Python web framework
- **Flask-CORS** - Cross-origin resource sharing
- **NumPy** - Numerical computing
- **Python-dateutil** - Date utilities

## 📊 API Endpoints

### Bloom Data
- `GET /api/bloom-data` - Get all bloom data points
- `GET /api/bloom-data/<region>` - Get regional bloom data

### Analytics
- `GET /api/trend-data?region=<region>&months=<months>` - Time series data
- `GET /api/insights` - Global insights and analytics

### System
- `GET /api/health` - Health check endpoint

## 🎨 Components

### InteractiveMap
- Global vegetation bloom visualization
- Color-coded intensity indicators
- Interactive popups with detailed information
- Real-time data updates

### TimeSlider
- Animated time series navigation
- Play/pause functionality
- Date range selection
- Smooth transitions

### TrendCharts
- D3.js-powered trend analysis
- Multiple metric support (NDVI, EVI, Intensity)
- Regional comparison
- Statistical insights

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend Configuration
The Flask backend runs on port 5000 by default. To change the port, modify `backend/app.py`:

```python
app.run(debug=True, host='0.0.0.0', port=5000)
```

## 📈 Data Sources

The application currently uses mock data that simulates:
- **NDVI (Normalized Difference Vegetation Index)**: Measures vegetation health
- **EVI (Enhanced Vegetation Index)**: Improved vegetation index
- **Bloom Intensity**: Percentage-based bloom activity
- **Regional Data**: Geographic distribution across continents

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the application: `npm run build`
2. Deploy to your preferred platform
3. Set environment variables for API URL

### Backend (Heroku/Railway/DigitalOcean)
1. Create `Procfile`: `web: python app.py`
2. Deploy with Python support
3. Install dependencies: `pip install -r requirements.txt`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation at `/api/health`
- Review the component documentation in `/components`

## 🔮 Future Enhancements

- [ ] Real-time satellite data integration
- [ ] Google Earth Engine integration
- [ ] Machine learning predictions
- [ ] Mobile app development
- [ ] Advanced filtering and search
- [ ] Export functionality
- [ ] User authentication
- [ ] Data persistence

---

**BloomWatch** - Where every bloom tells a story 🌸
