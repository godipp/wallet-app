import React from 'react';
import { getCurrentSeasonAndDay, formatPoints } from '../../utils/pointsCalculator';

export const DailyPoints: React.FC = () => {
  const { currentSeason, currentDay, points } = getCurrentSeasonAndDay();

  return (
    <div className="bg-white rounded-lg p-2 shadow-sm border border-gray-100 flex flex-col">
      <h3 className="text-sm font-medium text-gray-900 tracking-wide mt-auto">Daily Points</h3>
      <div className="text-sm text-gray-400 mb-auto">{formatPoints(points)}</div>
    </div>
  );
};
