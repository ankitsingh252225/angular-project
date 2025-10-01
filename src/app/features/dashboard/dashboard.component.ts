import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  user = JSON.parse(localStorage.getItem('user') || '{}');

  barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
  };

  barChartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  barChartType: ChartType = 'bar';
  barChartLegend = true;

  barChartData: ChartConfiguration['data'] = {
    labels: this.barChartLabels,
    datasets: [
      { data: [12, 19, 3, 5, 2], label: 'Tasks Completed' },
      { data: [2, 3, 20, 5, 1], label: 'Pending Tasks' }
    ]
  };

  constructor(private router: Router) { }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
 