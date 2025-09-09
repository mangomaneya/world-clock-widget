'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { City } from '@/types';

const CITIES: City[] = [
  { name: 'Seoul', timezone: 'Asia/Seoul', country: 'South Korea' },
  { name: 'New York', timezone: 'America/New_York', country: 'USA' },
  { name: 'London', timezone: 'Europe/London', country: 'UK' },
  { name: 'Tokyo', timezone: 'Asia/Tokyo', country: 'Japan' },
];

export default function WorldClock() {
  const [selectedCity, setSelectedCity] = useState<City>(CITIES[0]);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeOptions: Intl.DateTimeFormatOptions = {
        timeZone: selectedCity.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      
      const dateOptions: Intl.DateTimeFormatOptions = {
        timeZone: selectedCity.timezone,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      };

      setCurrentTime(now.toLocaleTimeString('en-US', timeOptions));
      setCurrentDate(now.toLocaleDateString('en-US', dateOptions));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [selectedCity]);

  const handleCityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const cityName = event.target.value;
    const city = CITIES.find(c => c.name === cityName);
    if (city) {
      setSelectedCity(city);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4"
      >
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            World Clock
          </h1>
          
          <div className="mb-6">
            <label htmlFor="city-select" className="block text-sm font-medium text-gray-600 mb-2">
              Select City
            </label>
            <select
              id="city-select"
              value={selectedCity.name}
              onChange={handleCityChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
            >
              {CITIES.map((city) => (
                <option key={city.name} value={city.name}>
                  {city.name}, {city.country}
                </option>
              ))}
            </select>
          </div>

          <motion.div
            key={selectedCity.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-4xl font-mono font-bold mb-2"
              >
                {currentTime}
              </motion.div>
              <div className="text-blue-100 text-sm">
                {currentDate}
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-700">
                {selectedCity.name}
              </h2>
              <p className="text-gray-500 text-sm">
                {selectedCity.country}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}