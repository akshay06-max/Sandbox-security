
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AttackStat } from '../types';

const attackColors = [
  '#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e',
  '#14b8a6', '#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef'
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-700 p-2 border border-gray-600 rounded">
        <p className="label text-white">{`${label} : ${payload[0].value}`}</p>
        <p className="intro text-gray-400">attacks</p>
      </div>
    );
  }

  return null;
};

export const AttackChart: React.FC<{ data: AttackStat[] }> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 250 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
          <XAxis type="number" stroke="#9ca3af" tick={{ fill: '#d1d5db', fontSize: 12 }} />
          <YAxis 
            dataKey="name" 
            type="category" 
            width={120}
            stroke="#9ca3af" 
            tick={{ fill: '#d1d5db', fontSize: 10 }} 
            interval={0}
          />
          <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255, 255, 255, 0.1)'}} />
          <Bar dataKey="count" barSize={20}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={attackColors[index % attackColors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
