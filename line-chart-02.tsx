"use client";

import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Opening Trend Ordered by Release Year (Sub Query)',
    },
  },
};

export async function getData() {
  const res = await fetch('/api/graph04');
  if (!res.ok) {
    throw new Error('Failed to get data');
  }
  return res.json();
}

export function LineChart02() {
  const [data, setData] = useState<any>({
    labels: [],
    datasets: [
      {
        label: 'Opening Trend Ordered by Release Year',
        data: [],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const jsonData = await getData();
      setData({
        labels: jsonData ? jsonData.map((item: { yr: string }) => item.yr) : [],
        datasets: [
          {
            label: 'Average Opening',
            data: jsonData ? jsonData.map((item: { avg_opening: number }) => item.avg_opening) : [],
            borderColor: 'rgb(0, 0, 255)',
            backgroundColor: 'rgba(0, 0, 255, 0.5)',
          },
          {
            label: 'Max Opening',
            data: jsonData ? jsonData.map((item: { max_opening: number }) => item.max_opening) : [],
            borderColor: 'rgb(0, 255, 0)',
            backgroundColor: 'rgba(0, 255, 0, 0.5)',
          },
          {
            label: 'Min Opening',
            data: jsonData ? jsonData.map((item: { min_opening: number }) => item.min_opening) : [],
            borderColor: 'rgb(255, 0, 0)',
            backgroundColor: 'rgba(255, 0, 0, 0.5)',
          },
          {
            label: 'Overall Average Opening',
            data: jsonData ? jsonData.map((item: { overall_avg: number }) => item.overall_avg) : [],
            borderColor: 'rgb(245, 158, 11)',
            backgroundColor: 'rgba(245, 158, 11, 0.5)',
            borderDash: [5, 5],
          },
        ],
      });
    }
    fetchData();
  }, []);

  return <Line data={data} options={options} />;
}