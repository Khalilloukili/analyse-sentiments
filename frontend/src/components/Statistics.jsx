import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import '../styles/Statistics.css';

export default function Statistics({ history }) {
  const positiveCount = history.filter(h => h.sentiment === 'Positive').length;
  const negativeCount = history.filter(h => h.sentiment === 'Negative').length;
  const total = history.length;

  const sentimentData = [
    { name: 'Positive', value: positiveCount, fill: '#10b981' },
    { name: 'Negative', value: negativeCount, fill: '#ef4444' },
  ];

  const timeData = getTimeSeriesData(history);

  const stats = [
    {
      label: 'Total Analyses',
      value: total,
      color: 'total',
    },
    {
      label: 'Positive Sentiments',
      value: positiveCount,
      percentage: total > 0 ? ((positiveCount / total) * 100).toFixed(1) : 0,
      color: 'positive',
    },
    {
      label: 'Negative Sentiments',
      value: negativeCount,
      percentage: total > 0 ? ((negativeCount / total) * 100).toFixed(1) : 0,
      color: 'negative',
    },
  ];

  return (
    <div className="statistics">
      <h3>Statistics & Analytics</h3>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className={`stat-card ${stat.color}`}>
            <div className="stat-card-label">{stat.label}</div>
            <div className="stat-card-value">{stat.value}</div>
            {stat.percentage !== undefined && (
              <div className="stat-card-percentage">{stat.percentage}%</div>
            )}
          </div>
        ))}
      </div>

      {total > 0 ? (
        <div className="charts-container">
          <div className="chart-wrapper">
            <h4>Sentiment Distribution</h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, percentage }) =>
                    `${name}: ${value} (${((value / total) * 100).toFixed(1)}%)`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {timeData.length > 0 && (
            <div className="chart-wrapper">
              <h4>Analysis Trend</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={timeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="positive" fill="#10b981" name="Positive" />
                  <Bar dataKey="negative" fill="#ef4444" name="Negative" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      ) : (
        <div className="empty-stats">
          <p>No data to display yet. Start analyzing to see statistics!</p>
        </div>
      )}
    </div>
  );
}

function getTimeSeriesData(history) {
  if (history.length === 0) return [];

  const hourBuckets = {};

  history.forEach(item => {
    const hour = new Date(item.timestamp).getHours();
    const key = `${hour}:00`;

    if (!hourBuckets[key]) {
      hourBuckets[key] = { positive: 0, negative: 0 };
    }

    if (item.sentiment === 'Positive') {
      hourBuckets[key].positive++;
    } else {
      hourBuckets[key].negative++;
    }
  });

  return Object.entries(hourBuckets)
    .map(([hour, data]) => ({
      hour,
      ...data,
    }))
    .sort((a, b) => parseInt(a.hour) - parseInt(b.hour));
}
