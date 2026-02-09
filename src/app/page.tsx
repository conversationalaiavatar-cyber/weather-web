import { useState, useEffect } from 'react';

interface WeatherData {
  current: {
    temperature: number;
    feels_like: number;
    weathercode: number;
    windspeed: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weathercode: number[];
  };
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'now' | 'forecast'>('now');
  const [weather, setWeather] = useState&lt;WeatherData | null&gt;(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Placeholder data for UI scaffold
  useEffect(() =&gt; {
    setLoading(false);
    setWeather({
      current: { temperature: 22, feels_like: 20, weathercode: 0, windspeed: 10 },
      daily: {
        time: ['2026-02-10', '2026-02-11', '2026-02-12', '2026-02-13', '2026-02-14', '2026-02-15', '2026-02-16'],
        temperature_2m_max: [24, 23, 25, 26, 22, 21, 23],
        temperature_2m_min: [15, 16, 14, 17, 15, 14, 16],
        weathercode: [0, 1, 0, 3, 0, 61, 0],
      },
    });
  }, []);

  return (
    &lt;div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8"&gt;
      &lt;div className="max-w-4xl mx-auto"&gt;
        {/* Header */}
        &lt;div className="text-center mb-8"&gt;
          &lt;h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4"&gt;
            Weather
          &lt;/h1&gt;
          &lt;div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/50"&gt;
            &lt;p className="text-2xl font-semibold text-gray-900"&gt;San Francisco, CA&lt;/p&gt;
            &lt;p className="text-sm text-gray-500"&gt;Clear Sky&lt;/p&gt;
          &lt;/div&gt;
        &lt;/div&gt;

        {/* Tabs */}
        &lt;div className="flex bg-white/80 backdrop-blur-md rounded-xl p-1 shadow-lg mb-6"&gt;
          &lt;button
            onClick={() =&gt; setActiveTab('now')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'now'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-500'
            }`}
          &gt;
            Now
          &lt;/button&gt;
          &lt;button
            onClick={() =&gt; setActiveTab('forecast')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'forecast'
                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-500'
            }`}
          &gt;
            7-Day Forecast
          &lt;/button&gt;
        &lt;/div&gt;

        {/* Content */}
        {loading ? (
          &lt;div className="flex justify-center items-center h-64"&gt;
            &lt;div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"&gt;&lt;/div&gt;
          &lt;/div&gt;
        ) : error ? (
          &lt;div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-center"&gt;
            {error}
          &lt;/div&gt;
        ) : (
          &lt;div className="space-y-6"&gt;
            {activeTab === 'now' &amp;&amp; weather &amp;&amp; (
              &lt;div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/50"&gt;
                &lt;div className="text-center mb-8"&gt;
                  &lt;p className="text-7xl font-black text-gray-900"&gt;{weather.current.temperature}°&lt;/p&gt;
                  &lt;p className="text-2xl font-semibold text-gray-600"&gt;Feels like {weather.current.feels_like}°&lt;/p&gt;
                &lt;/div&gt;
                &lt;div className="grid md:grid-cols-2 gap-6"&gt;
                  &lt;div className="text-center p-4 bg-gray-50/50 rounded-xl"&gt;
                    &lt;p className="text-2xl font-bold text-gray-900"&gt;{weather.current.windspeed} km/h&lt;/p&gt;
                    &lt;p className="text-sm text-gray-500"&gt;Wind Speed&lt;/p&gt;
                  &lt;/div&gt;
                  &lt;div className="text-center p-4 bg-gray-50/50 rounded-xl"&gt;
                    &lt;p className="text-2xl font-bold text-gray-900"&gt;0%&lt;/p&gt;
                    &lt;p className="text-sm text-gray-500"&gt;Precipitation&lt;/p&gt;
                  &lt;/div&gt;
                &lt;/div&gt;
              &lt;/div&gt;
            )}
            {activeTab === 'forecast' &amp;&amp; weather &amp;&amp; (
              &lt;div className="grid grid-cols-2 md:grid-cols-7 gap-4"&gt;
                {weather.daily.time.map((date, index) =&gt; (
                  &lt;div key={date} className="bg-white/80 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/50 text-center"&gt;
                    &lt;p className="font-semibold text-gray-900"&gt;{new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}&lt;/p&gt;
                    &lt;p className="text-2xl font-bold text-gray-900 mb-1"&gt;
                      {weather.daily.temperature_2m_max[index]}° / {weather.daily.temperature_2m_min[index]}°
                    &lt;/p&gt;
                    &lt;p className="text-sm text-gray-500"&gt;Sunny&lt;/p&gt;
                  &lt;/div&gt;
                ))}
              &lt;/div&gt;
            )}
          &lt;/div&gt;
        )}
      &lt;/div&gt;
    &lt;/div&gt;
  );
}
