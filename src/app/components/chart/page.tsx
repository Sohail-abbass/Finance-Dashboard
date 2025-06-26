'use client';
import { FiArrowUp } from 'react-icons/fi';
import { observer } from 'mobx-react-lite';
import { rootStore } from '../../store/rootStore';
import BarChartt from '../barchart/page';
import SalesChart from '../salarychart/page';
import styles from './chart.module.scss';

const Chart = observer(() => {
  const { sales } = rootStore;
  const { totalSales, totalCost } = sales.totalSummary;
  const { employees } = rootStore;
  const salaryTotalCollection = employees.getTotalSalaryCollection();

  return (
    <div className={styles.main}>
      <div className={styles.leftside}>
        <div className={styles.conclusion}>
          <h1 className={styles.heading}>Total Sales</h1>
          <h1 className={styles.salesAmount}>{totalSales}</h1>
          <p className={styles.growth}>
            <FiArrowUp color="#22c55e" />
            19% <span>compared to last year</span>
          </p>
        </div>
        <div className="chartWrapper">
        <BarChartt/>

        </div>
      </div>

      <div className={styles.rightside}>
        <div className={styles.conclusion}>
          <h1 className={styles.heading}>Total cost with Salary</h1>
          <h1 className={styles.salesAmount}>{totalCost + salaryTotalCollection}</h1>
          <p className={styles.growth}>
            <FiArrowUp color="#22c55e" />
            19% <span>compared to last year</span>
          </p>
        </div>
        <SalesChart className={styles.chart} />
      </div>
    </div>
  );
});

export default Chart;
