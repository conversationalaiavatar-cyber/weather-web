// Update to register SW
'use client';

import { useState, useEffect } from 'react';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}

// Rest of the component code remains the same as previous
interface WeatherData {
  current_weather: {
    temperature: number;
    windspeed: number;
    weathercode: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    apparent_temperature_max: number[];
    apparent_temperature_min: number[];
    precipitation_probability_max: number[];
    weathercode: number[];
    windspeed_10m_max: number[];
  };
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'now' | 'forecast'>('now');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState({ lat: 37.7749, lon: -122.4194 }); // SF default

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newLoc = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          setLocation(newLoc);
          fetchWeather(newLoc);
        },
        () => fetchWeather(location)
      );
    } else {
      fetchWeather(location);
    }
  }, []);

  const fetchWeather = async (loc: { lat: number; lon: number }) => {
    setLoading(true);
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_probability_max,weathercode,windspeed_10m_max&forecast_days=7&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      const timestamp = Date.now();
      localStorage.setItem('weather-cache', JSON.stringify({ data, timestamp }));
      setWeather(data);
    } catch (err) {
      const cached = localStorage.getItem('weather-cache');
      if (cached) {
        const { data } = JSON.parse(cached);
        setWeather(data);
      } else {
        setWeather(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (code: number) => {
    const icons = {
      0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️', 45: '🌫️', 48: '🌫️',
      51: '🌦️', 53: '🌦️', 55: '🌦️', 61: '🌧️', 63: '🌧️', 65: '🌧️',
      71: '🌨️', 73: '🌨️', 75: '🌨️', 80: '🌦️', 95: '⛈️'
    };
    return icons[code as keyof typeof icons] || '🌤️';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-center max-w-md">
          Unable to load weather data. Please check your connection or try again later.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Weather
          </h1>
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/50">
            <p className="text-2xl font-semibold text-gray-900">
              {location.lat.toFixed(4)}, {location.lon.toFixed(4)}
            </p>
            <p className="text-sm text-gray-500">
              {weather.current_weather.temperature}°C {getWeatherIcon(weather.current_weather.weathercode)}
            </p>
          </div>
        </div>

        <div className="flex bg-white/80 backdrop-blur-md rounded-xl p-1 shadow-lg mb-6">
          <button
            onClick={() => setActiveTab('now')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'now'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-500'
            }`}
          >
            Now
          </button>
          <button
            onClick={() => setActiveTab('forecast')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'forecast'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-500'
            }`}
          >
            7-Day Forecast
          </button>
        </div>

        <div className="space-y-6">
          {activeTab === 'now' && (
            <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/50">
              <div className="text-center mb-8">
                <p className="text-7xl font-black text-gray-900">{weather.current_weather.temperature}°</p>
                <p className="text-2xl font-semibold text-gray-600 mb-4">
                  {getWeatherIcon(weather.current_weather.weathercode)}
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-center p-4 bg-gray-50/50 rounded-xl">
                  <p className="text-2xl font-bold text-gray-900">{weather.current_weather.windspeed} km/h</p>
                  <p className="text-sm text-gray-500">Wind</p>
                </div>
                <div className="text-center p-4 bg-gray-50/50 rounded-xl">
                  <p className="text-2xl font-bold text-gray-900">--</p>
                  <p className="text-sm text-gray-500">Humidity</p>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'forecast' && (
            <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
              {weather.daily.time.slice(0,7).map((date, index) => (
                <div key={date} className="bg-white/80 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/50 text-center">
                  <p className="font-semibold text-gray-900 text-sm">{new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}</p>
                  <p className="text-2xl font-bold text-gray-900 mb-1">
                    {Math.round(weather.daily.temperature_2m_max[index])}° / {Math.round(weather.daily.temperature_2m_min[index])}°
                  </p>
                  <p className="text-sm text-gray-500">{getWeatherIcon(weather.daily.weathercode[index])}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Precip: {weather.daily.precipitation_probability_max?.[index] || 0}%
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
