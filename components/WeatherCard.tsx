import React from 'react';
import { WeatherData } from '../types';

interface WeatherCardProps {
  data: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => {
  // 根据天气状况获取简单的背景颜色/渐变类名
  const getBackgroundClass = (condition: string) => {
    if (condition.includes('雨')) return 'from-slate-500 to-slate-700';
    if (condition.includes('云') || condition.includes('阴')) return 'from-gray-400 to-blue-400';
    if (condition.includes('雪')) return 'from-blue-100 to-white text-slate-700';
    return 'from-yellow-400 to-orange-500'; // 默认晴天
  };

  const bgClass = getBackgroundClass(data.condition);
  const textColor = bgClass.includes('to-white') ? 'text-slate-700' : 'text-white';

  return (
    <div className={`w-full max-w-md mx-auto bg-gradient-to-br ${bgClass} rounded-3xl p-8 shadow-xl mb-6 text-center transform transition-all hover:scale-[1.02] duration-300 relative overflow-hidden`}>
      {/* 装饰性背景圆圈 */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white opacity-10 rounded-full blur-xl"></div>

      <div className={`relative z-10 ${textColor}`}>
        <h2 className="text-3xl font-bold mb-1 tracking-wide">{data.cityName}</h2>
        <p className="text-lg opacity-90 font-medium">{data.condition}</p>
        
        <div className="my-6 flex justify-center items-center">
          <span className="text-7xl font-bold">{Math.round(data.currentTemp)}</span>
          <span className="text-4xl mt-[-20px]">°C</span>
        </div>

        <div className="flex justify-around items-center bg-white/20 rounded-xl p-4 backdrop-blur-sm">
          <div className="flex flex-col items-center">
            <span className="text-sm opacity-80">湿度</span>
            <span className="font-semibold text-lg">{data.humidity}%</span>
          </div>
          <div className="w-px h-8 bg-white/30"></div>
          <div className="flex flex-col items-center">
            <span className="text-sm opacity-80">风速</span>
            <span className="font-semibold text-lg">{data.windSpeed}</span>
          </div>
        </div>
        
        <p className="mt-6 text-sm opacity-90 italic">
          "{data.description}"
        </p>
      </div>
    </div>
  );
};

export default WeatherCard;