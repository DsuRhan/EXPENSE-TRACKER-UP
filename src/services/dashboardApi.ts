// src/services/dashboardApi.ts
import api from './api';

export interface DashboardData {
  summary: {
    total_balance: number;
    income: number;
    expense: number;
  };
  chart: {
    date: string;
    income: number;
    expense: number;
  }[];
  recent_transactions: any[]; // Use proper Transaction type if available
}

export const dashboardAPI = {
  getStats: (params?: { month?: number; year?: number }): Promise<{ data: DashboardData }> =>
    api.get('/dashboard', { params }),
};
