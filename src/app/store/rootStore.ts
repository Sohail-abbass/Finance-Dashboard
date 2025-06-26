import { types } from "mobx-state-tree"
import { SalesModel } from "../store/SalesModel"
import { EmployeeModel } from "../store/EmployeeModel"

export const RootStore = types.model("RootStore", {
  sales: SalesModel,
  employees: EmployeeModel
})

export const rootStore = RootStore.create({
  sales: {},
  employees: {}
})




