import React from 'react';
import WeatherIcon from './WeatherIcon';

function WeatherDisplay({ data, unit, unitSymbol, convertTemp }) {
  const formatDate = (dateString) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(data.updatedAt).toLocaleDateString(undefined, options);
  };
  
  const temperatureValue = convertTemp(data.temperature);
  
  // Calculate climate indices
  const heatIndex = calculateHeatIndex(data.temperature, data.humidity);
  const windChill = data.windSpeed ? calculateWindChill(data.temperature, data.windSpeed) : null;
  const dewPoint = calculateDewPoint(data.temperature, data.humidity);
  
  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{data.location}</h2>
        <div className="updated-time">
          Updated: {formatDate(data.updatedAt)}
        </div>
      </div>
      
      <div className="weather-info">
        <div className="weather-primary">
          <div className="weather-icon-large">
            <WeatherIcon condition={data.condition} size="large" />
          </div>
          
          <div className="temperature-display">
            <span className="temperature-value">{temperatureValue.toFixed(1)}</span>
            <span className="temperature-unit">{unitSymbol}</span>
          </div>
          
          <div className="condition-text">
            {data.condition}
          </div>
        </div>
        
        <div className="weather-metrics">
          <div className="metric-row">
            <div className="metric-item">
              <div className="metric-icon">💧</div>
              <div className="metric-value">{data.humidity}%</div>
              <div className="metric-label">Humidity</div>
            </div>
            
            <div className="metric-item">
              <div className="metric-icon">💦</div>
              <div className="metric-value">{dewPoint.toFixed(1)}{unitSymbol}</div>
              <div className="metric-label">Dew Point</div>
            </div>
          </div>
          
          <div className="metric-row">
            {data.windSpeed && (
              <div className="metric-item">
                <div className="metric-icon">🌬️</div>
                <div className="metric-value">{data.windSpeed} km/h</div>
                <div className="metric-label">Wind</div>
              </div>
            )}
            
            {data.pressure && (
              <div className="metric-item">
                <div className="metric-icon">📊</div>
                <div className="metric-value">{data.pressure} hPa</div>
                <div className="metric-label">Pressure</div>
              </div>
            )}
          </div>
          
          <div className="metric-row">
            {heatIndex && (
              <div className="metric-item">
                <div className="metric-icon">🌡️</div>
                <div className="metric-value">{convertTemp(heatIndex).toFixed(1)}{unitSymbol}</div>
                <div className="metric-label">Feels Like</div>
              </div>
            )}
            
            {data.visibility && (
              <div className="metric-item">
                <div className="metric-icon">👁️</div>
                <div className="metric-value">{data.visibility} km</div>
                <div className="metric-label">Visibility</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Weather calculation functions
function calculateDewPoint(temperature, humidity) {
  // T = temperature in Celsius, RH = relative humidity in %
  const a = 17.27;
  const b = 237.7;
  const alpha = ((a * temperature) / (b + temperature)) + Math.log(humidity / 100.0);
  return (b * alpha) / (a - alpha);
}

function calculateHeatIndex(temperature, humidity) {
  // Simple heat index calculation based on temperature and humidity
  if (temperature < 20) return temperature; // Heat index only relevant at higher temps
  
  return temperature + 0.05 * humidity;
}

function calculateWindChill(temperature, windSpeed) {
  // Simple wind chill calculation
  if (temperature > 10 || windSpeed < 5) return null; // Wind chill only relevant at lower temps and higher winds
  
  return 13.12 + 0.6215 * temperature - 11.37 * Math.pow(windSpeed, 0.16) + 0.3965 * temperature * Math.pow(windSpeed, 0.16);
}

export default WeatherDisplay;
