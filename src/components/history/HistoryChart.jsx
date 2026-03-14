/**
 * History Chart Component.
 * Displays PHQ-9 score trends over time.
 */

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  ComposedChart
} from 'recharts';
import { SEVERITY_LEVELS } from '../../utils/constants';

export function HistoryChart({ assessments = [] }) {
  // Transform data for the chart
  const chartData = assessments
    .slice()
    .reverse()
    .map((assessment, index) => ({
      date: new Date(assessment.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      score: assessment.phq_score,
      severity: assessment.severity,
      fullDate: new Date(assessment.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-dark-100 border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-gray-400">{data.fullDate}</p>
          <p className="text-lg font-bold text-white">
            Score: {data.score}/27
          </p>
          <p className="text-sm text-primary capitalize">
            {data.severity.replace('_', ' ')}
          </p>
        </div>
      );
    }
    return null;
  };

  // Get severity zone color
  const getSeverityColor = (score) => {
    if (score <= 4) return '#22c55e';
    if (score <= 9) return '#6366f1';
    if (score <= 14) return '#f59e0b';
    if (score <= 19) return '#8b5cf6';
    return '#ef4444';
  };

  if (assessments.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        No assessment data available
      </div>
    );
  }

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={chartData}
          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          
          {/* Severity zones */}
          <ReferenceLine y={4} stroke="#22c55e" strokeDasharray="3 3" strokeOpacity={0.5} />
          <ReferenceLine y={9} stroke="#6366f1" strokeDasharray="3 3" strokeOpacity={0.5} />
          <ReferenceLine y={14} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity={0.5} />
          <ReferenceLine y={19} stroke="#8b5cf6" strokeDasharray="3 3" strokeOpacity={0.5} />
          
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
          
          <XAxis
            dataKey="date"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            axisLine={{ stroke: '#374151' }}
            tickLine={false}
          />
          
          <YAxis
            domain={[0, 27]}
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            axisLine={{ stroke: '#374151' }}
            tickLine={false}
            ticks={[0, 5, 10, 15, 20, 27]}
          />
          
          <Tooltip content={<CustomTooltip />} />
          
          <Area
            type="monotone"
            dataKey="score"
            stroke="none"
            fill="url(#scoreGradient)"
            fillOpacity={1}
          />
          
          <Line
            type="monotone"
            dataKey="score"
            stroke="#6366f1"
            strokeWidth={3}
            dot={({ cx, cy, payload }) => (
              <circle
                cx={cx}
                cy={cy}
                r={6}
                fill={getSeverityColor(payload.score)}
                stroke="#0f0f23"
                strokeWidth={2}
              />
            )}
            activeDot={{ r: 8, fill: '#6366f1', stroke: '#0f0f23', strokeWidth: 2 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
      
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs">
        {Object.entries(SEVERITY_LEVELS).map(([key, info]) => (
          <div key={key} className="flex items-center gap-1">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: getSeverityColor(parseInt(info.range.split('-')[0])) }}
            />
            <span className="text-gray-400">{info.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HistoryChart;
