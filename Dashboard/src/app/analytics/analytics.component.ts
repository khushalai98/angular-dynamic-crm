import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule
  ],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.scss'
})
export class AnalyticsComponent {

  searchTerm = '';
  selectedPeriod = '30';

  stats = [
    {
      value: '12.5k',
      title: 'Total Users',
      change: '+12%',
      icon: 'groups',
      color: 'purple'
    },
    {
      value: '243',
      title: 'Projects',
      change: '+8%',
      icon: 'folder',
      color: 'blue'
    },
    {
      value: '98.6%',
      title: 'Uptime',
      change: '+0.2%',
      icon: 'schedule',
      color: 'green'
    }
  ];

  periods = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
    { value: '365', label: 'Last 12 months' }
  ];

  private datasets: Record<string, { month: string; value: number }[]> = {
    '7': [
      { month: 'Mon', value: 30 },
      { month: 'Tue', value: 45 },
      { month: 'Wed', value: 38 },
      { month: 'Thu', value: 65 },
      { month: 'Fri', value: 55 },
      { month: 'Sat', value: 80 },
      { month: 'Sun', value: 95 }
    ],
    '30': [
      { month: 'Jan', value: 25 },
      { month: 'Feb', value: 45 },
      { month: 'Mar', value: 35 },
      { month: 'Apr', value: 68 },
      { month: 'May', value: 58 },
      { month: 'Jun', value: 88 },
      { month: 'Jul', value: 100 }
    ],
    '90': [
      { month: 'Jan', value: 20 },
      { month: 'Feb', value: 38 },
      { month: 'Mar', value: 32 },
      { month: 'Apr', value: 55 },
      { month: 'May', value: 70 },
      { month: 'Jun', value: 85 },
      { month: 'Jul', value: 100 }
    ],
    '365': [
      { month: 'Jan', value: 18 },
      { month: 'Mar', value: 30 },
      { month: 'May', value: 42 },
      { month: 'Jul', value: 55 },
      { month: 'Sep', value: 70 },
      { month: 'Nov', value: 85 },
      { month: 'Dec', value: 100 }
    ]
  };

  chartData = this.datasets['30'];

  trafficSources = [
    { name: 'Direct', value: 52, color: '#8065df' },
    { name: 'Search', value: 32, color: '#45bd9a' },
    { name: 'Referral', value: 16, color: '#f1b84b' },
  ];



  get chartPoints(): string {
    const width = 600;
    const height = 180;
    const step = width / (this.chartData.length - 1);

    return this.chartData.map((point, index) => {
      const x = index * step;
      const y = height - (point.value / 110) * height;

      return `${x},${y}`;
    }).join(' ');
  }

  get chartAreaPoints(): string {
    return `0,190 ${this.chartPoints} 600,190`;
  }

  updatePeriod() {
    this.chartData = this.datasets[this.selectedPeriod] || [];
  }
}
