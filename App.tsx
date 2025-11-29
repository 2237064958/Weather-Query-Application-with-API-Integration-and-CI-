import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import HistoryList from './components/HistoryList';
import { fetchWeather } from './services/weatherService';
import { WeatherData, SearchHistoryItem } from './types';

const App: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);

  // 从本地存储加载历史记录
  useEffect(() => {
    const savedHistory = localStorage.getItem('weather_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  // 更新历史记录
  const addToHistory = (query: string) => {
    setHistory((prev) => {
      // 移除重复项
      const filtered = prev.filter((item) => item.query !== query);
      const newItem: SearchHistoryItem = {
        id: Date.now().toString(),
        query,
        timestamp: Date.now(),
      };
      const newHistory = [newItem, ...filtered].slice(0, 5); // 只保留最近5条
      localStorage.setItem('weather_history', JSON.stringify(newHistory));
      return newHistory;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('weather_history');
  };

  const handleSearch = useCallback(async (query: string) => {
    // 处理GPS定位时的特殊状态
    if (query === "GPS_LOCATING") {
      setLoading(true);
      return;
    }
    if (query === "") {
        setLoading(false);
        return;
    }

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const data = await fetchWeather(query);
      setWeather(data);
      // 如果查询的是坐标，保存城市名更友好，但为了复用查询逻辑，这里存查询词
      // 优化：如果返回了城市名，下次可以优先展示城市名
      addToHistory(query.includes(',') ? data.cityName : query);
    } catch (err: any) {
      setError(err.message || "无法获取天气信息，请稍后重试。");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-4">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">智能天气助手</h1>
        <p className="text-slate-500 text-sm">Powered by Gemini AI & Google Search</p>
      </header>

      <main className="w-full max-w-lg">
        <SearchBar onSearch={handleSearch} isLoading={loading} />

        {error && (
          <div className="w-full bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded mb-6 animate-pulse" role="alert">
            <p className="font-bold">出错啦</p>
            <p>{error}</p>
          </div>
        )}

        {loading && !weather && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="text-slate-400 animate-pulse">正在连接卫星获取数据...</p>
          </div>
        )}

        {weather && (
          <div className="animate-fade-in-up">
            <WeatherCard data={weather} />
            <ForecastList forecast={weather.forecast} />
            
            {/* 来源显示 */}
            {weather.sources && weather.sources.length > 0 && (
              <div className="w-full max-w-md mx-auto mt-4 mb-6">
                <p className="text-xs text-gray-400 mb-1 pl-2">数据来源:</p>
                <div className="flex flex-wrap gap-2 px-2">
                  {weather.sources.map((source, idx) => (
                    <a 
                      key={idx} 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-600 truncate max-w-[150px] block"
                    >
                      {source.title || source.uri}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <HistoryList 
            history={history} 
            onSelect={handleSearch} 
            onClear={clearHistory}
        />
      </main>
      
      {/* 简单的CSS动画定义 */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate3d(0, 20px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;