"use client";
import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { observer } from "mobx-react-lite";
import { rootStore } from "../../store/rootStore";
import styles from './scatter.module.scss';

const Scatter = observer(() => {
  const { sales } = rootStore;
  const { totalCost = 0, totalSales = 0 } = sales.totalSummary || {};
  const { employees } = rootStore;
  const salaryTotalCollection = employees.getTotalSalaryCollection?.() || 0;
  const balance = 0;
  const totalBalance = totalSales + totalCost + salaryTotalCollection + balance;

  console.log("Total Balance:", totalBalance);

  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chartInstance = echarts.init(chartRef.current);

    const option = {
      title: {
        text: 'Sales vs Cost Scatter Plot',
        left: 'center',
        top: 10,
        textStyle: {
          color: '#fff'
        }
      },
      tooltip: {
        trigger: 'item',
        formatter: params => `Sales: ${params.value[0]}<br/>Cost: ${params.value[1]}`
      },
      xAxis: {
        name: 'Total Sales',
        nameTextStyle: { color: '#aaa' },
        axisLabel: { color: '#ccc' },
        splitLine: { lineStyle: { color: '#333' } }
      },
      yAxis: {
        name: 'Total Cost',
        nameTextStyle: { color: '#aaa' },
        axisLabel: { color: '#ccc' },
        splitLine: { lineStyle: { color: '#333' } }
      },
      series: [
        {
          symbolSize: 30,
          data: [
            [totalSales, totalCost]
          ],
          type: 'scatter',
          itemStyle: {
            color: '#58B3CC'
          }
        }
      ],
      backgroundColor: '#1a1a1a'
    };

    chartInstance.setOption(option);

    return () => {
      chartInstance.dispose();
    };
  }, [totalCost, totalSales]);

  return (
    <div className={styles.container}>
      <h1>Relationship between sales and cost</h1>
      <div ref={chartRef} className={styles.chartBox} />
    </div>
  );
});

export default Scatter;
