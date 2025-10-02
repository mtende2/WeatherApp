import React from 'react';

function WeatherAlerts({ alert }) {
  // Determine alert level/severity based on content
  const getAlertLevel = (alertText) => {
    const lowercaseAlert = alertText.toLowerCase();
    
    if (lowercaseAlert.includes('warning') || 
        lowercaseAlert.includes('severe') || 
        lowercaseAlert.includes('danger') ||
        lowercaseAlert.includes('flood') ||
        lowercaseAlert.includes('hurricane') ||
        lowercaseAlert.includes('tornado')) {
      return 'severe';
    } else if (lowercaseAlert.includes('watch') || 
              lowercaseAlert.includes('advisory')) {
      return 'moderate';
    } else {
      return 'mild';
    }
  };

  const alertLevel = getAlertLevel(alert);
  
  return (
    <div className={`weather-alert alert-${alertLevel}`}>
      <div className="alert-icon">
        ⚠️
      </div>
      <div className="alert-content">
        <h3>Weather Alert</h3>
        <p>{alert}</p>
      </div>
    </div>
  );
}

export default WeatherAlerts;
