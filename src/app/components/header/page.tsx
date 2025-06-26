"use client";
import React, { useEffect, useRef } from 'react';
import { FiSearch, FiBell, FiDownload, FiArrowUp } from 'react-icons/fi';
import * as echarts from 'echarts';
import { rootStore } from "../../store/rootStore";
import { observer } from "mobx-react-lite";
import './style.css';
import Chart from '../chart/page';

const Header = observer(() => {
  const { sales } = rootStore;
  const { totalCost = 0, totalSales = 0 } = sales.totalSummary || {};
  const { employees } = rootStore;
  const salaryTotalCollection = employees.getTotalSalaryCollection?.() || 0;
  const balance = 199999;

  const totalBalance = totalSales + totalCost + salaryTotalCollection + balance;

  console.log("Total Balance:", totalBalance);  // ✅ correct numeric total

  const chartRef = useRef(null);
  useEffect(() => {
    if (!chartRef.current) return;

    const chartInstance = echarts.init(chartRef.current);
    const sales = totalSales;
    const cost = totalCost;
    const salary = salaryTotalCollection;
    const others = Math.max(sales - cost - salary, 0);

    const option = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        top: 'bottom',
        textStyle: { color: '#aaa' }
      },
      series: [
        {
          name: 'Expense Breakdown',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#1a1a1a',
            borderWidth: 2
          },
          label: {
            color: '#ddd'
          },
          labelLine: {
            show: false
          },
          data: [
            { value: cost, name: 'Cost' },
            { value: salary, name: 'Salary' },
            { value: others, name: 'Others' }
          ]
        }
      ]
    };

    chartInstance.setOption(option);

    return () => {
      chartInstance.dispose();
    };
  }, [totalCost, salaryTotalCollection]);

  return (
    <div className="HeaderWrapper">
      <div className="TopRow">
        <div className="navigation">

          <span>Dashboard</span>
          <span>Report</span>
          <span>Product</span>
          <span>Transaction</span>
        </div>
        <div className="right-action">

          <div className="search-box">
            <FiSearch color="#aaa" />
            <input placeholder="Search something here..." />
          </div>
          <FiBell size={20} />
          <img className='profile-img' src="https://i.pravatar.cc/150?img=32" alt="Profile" />
        </div>

      </div>
      <div className="mid-row">
        <div className="greet">

          <h2>Good Morning, Sohail</h2>
          <p>Track your target and transaction here!</p>
        </div>
        <div className="year-export">

          <select>
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
          </select>
          <button>
            <FiDownload /> Export Data
          </button>
        </div>
      </div>

      <div className="dynamic-row">
        <div className="card">
          <h2>Total Balance</h2>
          <h1>${totalBalance}</h1>
          <p>
            <FiArrowUp color="#22c55e" /> 19 <span>gross</span>
          </p>
        </div>

        <div className="card">
          <h2>Total Income</h2>
          <h1>${totalSales}</h1>
          <p>
            <FiArrowUp color="#22c55e" /> 12 <span>gross</span>
          </p>
        </div>
        <div className="card">
          <h2>Total Expense</h2>
          <h1>${totalCost}</h1>
          <p>
            <FiArrowUp color="#22c55e" /> 6 <span>gross</span>
          </p>
        </div>
       <div className='chart' ref={chartRef}></div>


      </div>

    </div>

  );
});

export default Header;
