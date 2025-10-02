// App.js
import React, { useState, useEffect } from 'react';
import './App.css';
import WeatherDisplay from './components/WeatherDisplay';
import SearchBar from './components/SearchBar';
import WeatherMap from './components/WeatherMap';
import WeatherChart from './components/WeatherChart';
import RecentSearches from './components/RecentSearches';
import WeatherAlerts from './components/WeatherAlerts';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [view, setView] = useState('main'); // 'main', 'chart', 'map'
  const [unit, setUnit] = useState('celsius'); // 'celsius' or 'fahrenheit'
  const [darkMode, setDarkMode] = useState(false);

  // Load recent searches from localStorage on component mount
  useEffect(() => {
    const savedSearches = localStorage.getItem('recentSearches');
    if (savedSearches) {
      setRecentSearches(JSON.parse(savedSearches));
    }
    
    // Check for dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const searchLocation = async (location) => {
    try {
      setLoading(true);
      setError(null);
      
      const url = `http://localhost:5000/api/weather?location=${encodeURIComponent(location)}`;
      console.log(`Fetching from: ${url}`);
      
      const response = await fetch(url, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`Location not found or server error: ${response.status}`);
      }
      
      const responseText = await response.text();
      const data = JSON.parse(responseText);
      console.log('Weather data received:', data);
      
      setWeatherData(data);
      
      // Update recent searches
      updateRecentSearches(location);
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const updateRecentSearches = (location) => {
    // Add to recent searches if not already present
    if (!recentSearches.includes(location)) {
      const updatedSearches = [location, ...recentSearches.slice(0, 4)];
      setRecentSearches(updatedSearches);
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleUnit = () => {
    setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  const temperatureInSelectedUnit = (celsius) => {
    if (unit === 'fahrenheit') {
      return (celsius * 9/5) + 32;
    }
    return celsius;
  };

  const unitSymbol = unit === 'celsius' ? '°C' : '°F';

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <header className="app-header">
        <div className="header-content">
          <h1>Embu Real-Time Weather Prediction System</h1>
          <div className="header-controls">
            <button 
              className="mode-toggle" 
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button 
              className="unit-toggle" 
              onClick={toggleUnit}
              aria-label={`Switch to ${unit === 'celsius' ? 'Fahrenheit' : 'Celsius'}`}
            >
              {unitSymbol}
            </button>
          </div>
        </div>
        <div className="nav-tabs">
          <button 
            className={view === 'main' ? 'active' : ''} 
            onClick={() => setView('main')}
          >
            Overview
          </button>
          <button 
            className={view === 'chart' ? 'active' : ''} 
            onClick={() => setView('chart')}
            disabled={!weatherData}
          >
            Analytics
          </button>
          <button 
            className={view === 'map' ? 'active' : ''} 
            onClick={() => setView('map')}
            disabled={!weatherData}
          >
            Map View
          </button>
        </div>
      </header>

      <main className="container">
        <div className="search-section">
          <SearchBar onSearch={searchLocation} />
          <RecentSearches 
            searches={recentSearches} 
            onSelect={searchLocation} 
          />
        </div>
        
        {loading && <div className="loading">
          <div className="loading-spinner"></div>
          <p>Fetching meteorological data...</p>
        </div>}
        
        {error && <div className="error-message">
          <h3>Error Encountered</h3>
          <p>{error}</p>
        </div>}
        
        {weatherData && view === 'main' && (
          <>
            <WeatherDisplay 
              data={weatherData} 
              unit={unit} 
              unitSymbol={unitSymbol} 
              convertTemp={temperatureInSelectedUnit} 
            />
            
            {weatherData.predictedEvent && (
              <WeatherAlerts alert={weatherData.predictedEvent} />
            )}
          </>
        )}
        
        {weatherData && view === 'chart' && (
          <WeatherChart 
            data={weatherData} 
            unit={unit} 
            unitSymbol={unitSymbol} 
            convertTemp={temperatureInSelectedUnit} 
          />
        )}
        
        {weatherData && view === 'map' && (
          <WeatherMap location={weatherData.location} />
        )}
      </main>
      
      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Embu Weather Real-Time System</p>
        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">API</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}

export default App;