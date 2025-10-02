import React from 'react';

function WeatherIcon({ condition }) {
  // Map weather conditions to appropriate icons
  const getIconClass = () => {
    const conditionLower = condition.toLowerCase();
    
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
      return 'rainy';
    } else if (conditionLower.includes('sun') || conditionLower.includes('clear')) {
      return 'sunny';
    } else if (conditionLower.includes('cloud')) {
      return 'cloudy';
    } else if (conditionLower.includes('snow')) {
      return 'snowy';
    } else if (conditionLower.includes('storm') || conditionLower.includes('thunder')) {
      return 'stormy';
    } else {
      return 'default';
    }
  };

  return (
    <div className={`weather-icon-wrapper ${getIconClass()}`}>
      {/* This would be replaced with actual icon components or images */}
      <div className="icon-placeholder">{getIconClass()}</div>
    </div>
  );
}

export default WeatherIcon;
