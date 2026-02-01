export interface IReport {
  overallStat: IOverallStat[];
  topProducts: ITopProducts[];
  salesByUser: ISalesByUser[];
  monthlySales: IMonthlySales[];
}

export interface IReportRes {
  message: string;
  data: IReport;
}

export interface IOverallStat {
  totalSalesAmount: number;
  totalQuantitySold: number;
  totalPurchases: number;
  receivedOrdersCount: number;
  cancelledOrdersCount: number;
}

export interface ITopProducts {
  name: string;
  actualRevenue: number;
  actualQuantity: number;
  returnedQuantity: number;
  imgURL: string;
}

export interface ISalesByUser {
  name: string;
  successfulOrdersCount: number;
  totalOrdersCount: number;
  totalQuantity: number;
  totalSpent: number;
}

export interface IMonthlySales {
  actualRevenue: number;
  lostRevenue: number;
  totalQuantity: number;
  totalCancelledItems: number;
}
