"use client";

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', focus: 65, discipline: 80 },
  { name: 'Tue', focus: 85, discipline: 90 },
  { name: 'Wed', focus: 75, discipline: 85 },
  { name: 'Thu', focus: 95, discipline: 95 },
  { name: 'Fri', focus: 88, discipline: 88 },
  { name: 'Sat', focus: 92, discipline: 98 },
  { name: 'Sun', focus: 98, discipline: 100 },
];

export default function PerformanceChart() {
  return (
    <div className="w-full h-48 mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="name" 
            stroke="#666" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="#666" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
            domain={[0, 100]}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', fontSize: '10px' }}
            itemStyle={{ color: '#ff0000' }}
          />
          <Line 
            type="monotone" 
            dataKey="focus" 
            stroke="#ff0000" 
            strokeWidth={2} 
            dot={{ fill: '#ff0000', r: 3 }}
            activeDot={{ r: 5, strokeWidth: 0 }}
          />
          <Line 
            type="monotone" 
            dataKey="discipline" 
            stroke="#8b0000" 
            strokeWidth={1} 
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
