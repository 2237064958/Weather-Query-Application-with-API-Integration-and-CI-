import React from 'react';
import { SearchHistoryItem } from '../types';

interface HistoryListProps {
  history: SearchHistoryItem[];
  onSelect: (query: string) => void;
  onClear: () => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect, onClear }) => {
  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <div className="flex justify-between items-end mb-2 px-2">
        <h3 className="text-gray-500 font-semibold text-xs uppercase tracking-wider">最近搜索</h3>
        <button 
          onClick={onClear}
          className="text-xs text-red-400 hover:text-red-600 hover:underline transition-colors"
        >
          清空历史
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.query)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-600 text-sm hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all shadow-sm active:scale-95"
          >
            {item.query.split(',')[0]} {/* 如果是坐标，只显示部分，实际查询可以优化显示名 */}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HistoryList;