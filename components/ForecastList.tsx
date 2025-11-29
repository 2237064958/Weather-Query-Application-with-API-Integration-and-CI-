import React from 'react';
import { DailyForecast } from '../types';

interface ForecastListProps {
  forecast: DailyForecast[];
}

const ForecastList: React.FC<ForecastListProps> = ({ forecast }) => {
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6 mb-6">
      <h3 className="text-gray-500 font-semibold mb-4 uppercase text-xs tracking-wider">未来 3 天预报</h3>
      <div className="space-y-4">
        {forecast.map((day, index) => (
          <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
            <div className="flex items-center space-x-4 w-1/3">
              <span className="font-bold text-gray-700">{day.date}</span>
            </div>
            
            <div className="text-center w-1/3">
                <span className="text-sm px-2 py-1 bg-blue-50 text-blue-600 rounded-lg font-medium">
                  {day.condition}
                </span>
            </div>

            <div className="flex items-center justify-end space-x-2 w-1/3">
              <span className="font-bold text-gray-800">{day.tempHigh}°</span>
              <span className="text-gray-400 text-sm">/</span>
              <span className="text-gray-400">{day.tempLow}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;