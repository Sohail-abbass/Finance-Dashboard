 import { observer } from "mobx-react-lite";
import { rootStore } from "../../store/rootStore";
import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";

const TotalSalesChart = observer(() => {
  const { sales } = rootStore; 
  const chartRef = useRef(null);

  useEffect(() => {
    sales.fetchSales();
  }, []);

  useEffect(() => {
    if (sales.totalMonthlySales.length && chartRef.current) {
      const chart = echarts.init(chartRef.current);
      const option = {
        title: { text: "Total Sales per Month" },
        tooltip: {},
        xAxis: {
          type: "category",
          data: sales.totalMonthlySales.map((d) => d.month),
        },
        yAxis: { type: "value" },
        series: [
          {
            type: "bar",
            data: sales.totalMonthlySales.map((d) => d.totalSales),
            itemStyle: { color: "#22c55e" },
          },
        ],
      };
      chart.setOption(option);
      return () => chart.dispose();
    }
  }, [sales.totalMonthlySales]);

  return <div ref={chartRef} 
   style={{ width: "100%", height: "calc(100vh - 500px)" }}

     />;
});

export default TotalSalesChart;