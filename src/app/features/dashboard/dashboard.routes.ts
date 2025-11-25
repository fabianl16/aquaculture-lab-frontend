import { Routes } from "@angular/router";
import { DashboardLayout } from "./layouts/dashboard-layout/dashboard-layout";
import { SimulationPage } from "./pages/simulation-page/simulation-page";



export const dashboardRoutes : Routes = [
  {
    path: '',
    component: DashboardLayout,
    children: [
      {
        path: 'simulations',
        component: SimulationPage
      },
      {
        path: '**',
        redirectTo: 'simulations'
      }
    ]
  }
]


export default dashboardRoutes;





