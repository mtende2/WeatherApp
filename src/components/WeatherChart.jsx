import React, { useState } from 'react';

function WeatherChart({ data, unit, unitSymbol, convertTemp }) {
  const [chartType, setChartType] = useState('temperature'); // 'temperature', 'humidity', 'comparison'
  
  // Mock historical data - in a real app, this would come from an API
  const historicalData = [
    { day: 'Mon', temp: data.temperature - 2, humidity: data.humidity - 5 },
    { day: 'Tue', temp: data.temperature - 1, humidity: data.humidity - 2 },
    { day: 'Wed', temp: data.temperature, humidity: data.humidity },
    { day: 'Thu', temp: data.temperature + 1, humidity: data.humidity + 3 },
    { day: 'Fri', temp: data.temperature + 2, humidity: data.humidity + 5 },
    { day: 'Sat', temp: data.temperature + 1, humidity: data.humidity + 2 },
    { day: 'Sun', temp: data.temperature - 1, humidity: data.humidity - 3 },
  ];
  
  // Calculate the max values for scaling the charts
  const maxTemp = Math.max(...historicalData.map(d => d.temp)) + 5;
  const maxHumidity = 100; // Humidity is always 0-100%
  
  const renderTemperatureChart = () => {
    return (
      <div className="chart-container">
        <h3>Weekly Temperature Trend for {data.location}</h3>
        <div className="temperature-chart">
          {historicalData.map((day, index) => (
            <div key={index} className="chart-bar-container">
              <div 
                className="temperature-bar"
                style={{ 
                  height: `${(convertTemp(day.temp) / convertTemp(maxTemp)) * 100}%` 
                }}
              >
                <span className="bar-value">{convertTemp(day.temp).toFixed(1)}{unitSymbol}</span>
              </div>
              <div className="bar-label">{day.day}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  const renderHumidityChart = () => {
    return (
      <div className="chart-container">
        <h3>Weekly Humidity Trend for {data.location}</h3>
        <div className="humidity-chart">
          {historicalData.map((day, index) => (
            <div key={index} className="chart-bar-container">
              <div 
                className="humidity-bar"
                style={{ 
                  height: `${(day.humidity / maxHumidity) * 100}%` 
                }}
              >
                <span className="bar-value">{day.humidity}%</span>
              </div>
              <div className="bar-label">{day.day}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  const renderComparisonChart = () => {
    // Calculate average for temperature and humidity
    const avgTemp = historicalData.reduce((sum, day) => sum + day.temp, 0) / historicalData.length;
    const avgHumidity = historicalData.reduce((sum, day) => sum + day.humidity, 0) / historicalData.length;
    
    // Calculate the seasonal average (mock data)
    const seasonalAvgTemp = data.temperature - 1;
    const seasonalAvgHumidity = data.humidity - 3;
    
    return (
      <div className="chart-container">
        <h3>Weather Comparison for {data.location}</h3>
        <div className="comparison-chart">
          <div className="comparison-metric">
            <h4>Temperature</h4>
            <div className="comparison-bars">
              <div className="comparison-bar-container">
                <div 
                  className="comparison-bar current"
                  style={{ 
                    height: `${(convertTemp(data.temperature) / convertTemp(maxTemp)) * 100}%` 
                  }}
                >
                  <span className="bar-value">{convertTemp(data.temperature).toFixed(1)}{unitSymbol}</span>
                </div>
                <div className="bar-label">Current</div>
              </div>
              
              <div className="comparison-bar-container">
                <div 
                  className="comparison-bar weekly"
                  style={{ 
                    height: `${(convertTemp(avgTemp) / convertTemp(maxTemp)) * 100}%` 
                  }}
                >
                  <span className="bar-value">{convertTemp(avgTemp).toFixed(1)}{unitSymbol}</span>
                </div>
                <div className="bar-label">Weekly Avg</div>
              </div>
              
              <div className="comparison-bar-container">
                <div 
                  className="comparison-bar seasonal"
                  style={{ 
                    height: `${(convertTemp(seasonalAvgTemp) / convertTemp(maxTemp)) * 100}%` 
                  }}
                >
                  <span className="bar-value">{convertTemp(seasonalAvgTemp).toFixed(1)}{unitSymbol}</span>
                </div>
                <div className="bar-label">Seasonal Avg</div>
              </div>
            </div>
          </div>
          
          <div className="comparison-metric">
            <h4>Humidity</h4>
            <div className="comparison-bars">
              <div className="comparison-bar-container">
                <div 
                  className="comparison-bar current"
                  style={{ 
                    height: `${(data.humidity / maxHumidity) * 100}%` 
                  }}
                >
                  <span className="bar-value">{data.humidity}%</span>
                </div>
                <div className="bar-label">Current</div>
              </div>
              
              <div className="comparison-bar-container">
                <div 
                  className="comparison-bar weekly"
                  style={{ 
                    height: `${(avgHumidity / maxHumidity) * 100}%` 
                  }}
                >
                  <span className="bar-value">{avgHumidity.toFixed(0)}%</span>
                </div>
                <div className="bar-label">Weekly Avg</div>
              </div>
              
              <div className="comparison-bar-container">
                <div 
                  className="comparison-bar seasonal"
                  style={{ 
                    height: `${(seasonalAvgHumidity / maxHumidity) * 100}%` 
                  }}
                >
                  <span className="bar-value">{seasonalAvgHumidity.toFixed(0)}%</span>
                </div>
                <div className="bar-label">Seasonal Avg</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="weather-analytics">
      <div className="chart-controls">
        <button 
          className={chartType === 'temperature' ? 'active' : ''} 
          onClick={() => setChartType('temperature')}
        >
          Temperature
        </button>
        <button 
          className={chartType === 'humidity' ? 'active' : ''} 
          onClick={() => setChartType('humidity')}
        >
          Humidity
        </button>
        <button 
          className={chartType === 'comparison' ? 'active' : ''} 
          onClick={() => setChartType('comparison')}
        >
          Comparison
        </button>
      </div>
      
      <div className="chart-view">
        {chartType === 'temperature' && renderTemperatureChart()}
        {chartType === 'humidity' && renderHumidityChart()}
        {chartType === 'comparison' && renderComparisonChart()}
      </div>
      
      <div className="chart-legend">
        <div className="legend-note">
          <strong>Note:</strong> Historical data is simulated for demonstration purposes.
        </div>
      </div>
    </div>
  );
}


export default WeatherChart;