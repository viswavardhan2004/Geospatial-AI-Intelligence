import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ForecastData {
  ds: string;
  yhat: number;
  yhat_lower: number;
  yhat_upper: number;
}

const ForecastChart: React.FC<{ forecastData: ForecastData[] }> = ({ forecastData }) => {
  const data = {
    labels: forecastData.map(d => new Date(d.ds).toLocaleDateString(undefined, { month: 'short', year: '2-digit' })),
    datasets: [
      {
        label: 'Predicted Price/sqft',
        data: forecastData.map(d => d.yhat),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Upper Bound',
        data: forecastData.map(d => d.yhat_upper),
        borderColor: 'rgba(59, 130, 246, 0.2)',
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0,
      },
      {
        label: 'Lower Bound',
        data: forecastData.map(d => d.yhat_lower),
        borderColor: 'rgba(59, 130, 246, 0.2)',
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0,
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: { color: '#94a3b8' }
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#64748b' }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#64748b' }
      }
    }
  };

  return <Line data={data} options={options} />;
};

export default ForecastChart;
