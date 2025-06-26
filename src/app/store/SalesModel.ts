
import { types, flow } from "mobx-state-tree";

const SaleRecord = types.model("SaleRecord", {
  branchId: types.string,
  name: types.string,
  location: types.string,
  month: types.string,
  sales: types.number,
  cost: types.number,
});

export const SalesModel = types
  .model("SalesModel", {
    salesData: types.optional(types.array(SaleRecord), []),
  })
  .views((self) => ({
    get totalMonthlySales() {
      const monthlyMap = new Map<string, number>();

      self.salesData.forEach((item) => {
        monthlyMap.set(
          item.month,
          (monthlyMap.get(item.month) || 0) + item.sales
        );
      });

      return Array.from(monthlyMap.entries()).map(([month, totalSales]) => ({
        month,
        totalSales,
      }));
    },

    get totalSummary() {
      let totalSales = 0;
      let totalCost = 0;

      self.salesData.forEach((item) => {
        totalSales += item.sales;
        totalCost += item.cost;
      });

      return { totalSales, totalCost };
    },
  }))
  .actions((self) => ({
    fetchSales: flow(function* () {
      try {
        const res = yield fetch("/branchSale.JSON");
        const data = yield res.json();
        self.salesData = data;
      } catch (err) {
        console.error("Sales fetch error:", err);
      }
    }),

    setUploadedSales(data) {
      self.salesData = data;
    },
  }));
