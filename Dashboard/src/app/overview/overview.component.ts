import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { PLATFORM_ID } from '@angular/core';
import { platformBrowser, } from '@angular/platform-browser';

interface Metric {
  title: string;
  value: string;
  data: number[];
}




@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [MatCardModule, MatProgressBarModule, FormsModule, CommonModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatCardModule, MatSelectModule, MatButtonModule, MatNativeDateModule],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss'
})
export class OverviewComponent implements OnInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }
  metrics: Metric[] = [];

  ngOnInit() {
    this.updateGraph();
    this.loadOverviewData();
  }


  selectedCategories: string[] = [
    'Rows read',
    'Rows written',
    'Queries',
    'Payments completed',
    'Sign ups',
    'Logins'
  ];

  categories: string[] = [
    'Rows read',
    'Rows written',
    'Queries',
    'Payments completed',
    'Sign ups',
    'Logins',
    'Active users',
    'New users'
  ];

  get remainingCategories(): number {
    return Math.max(0, this.selectedCategories.length - 1);
  }


  startDate: Date = new Date(2024, 3, 16);
  endDate: Date = new Date(2024, 4, 16);
  selectedPeriod: string = 'none';

  periods = [
    { value: 'previous', viewValue: 'Previous period' },
    { value: 'year', viewValue: 'Last year' },
    { value: 'none', viewValue: 'No comparison' }
  ];

  allMetrics: Metric[] = [

    {
      title: 'Rows read',
      value: '643,015',
      data: [20, 21, 20, 21, 20, 21, 23, 22, 24, 30, 40, 55, 70, 88, 98, 100]
    },

    {
      title: 'Rows written',
      value: '83,197',
      data: [75, 60, 70, 90, 95, 100, 90, 75, 80, 60, 50, 55, 45, 65, 90, 95, 85, 100]
    },

    {
      title: 'Queries',
      value: '14,447',
      data: [80, 80, 30, 80, 80, 80, 30, 80, 80, 80, 35, 28, 85, 88, 85, 30, 80, 82, 80]
    },

    {
      title: 'Payments completed',
      value: '$2,850',
      data: [40, 30, 85, 65, 75, 60, 35, 35, 95, 100, 40, 35, 35, 45, 48, 10, 40, 100, 85, 75, 100, 20, 15, 30, 35, 45, 48]
    },

    {
      title: 'Sign ups',
      value: '2,098',
      data: [85, 90, 75, 60, 70, 35, 40, 100, 90, 85, 45, 65, 55, 60, 95, 90, 25, 25, 100, 85, 80, 95, 65, 15, 60, 65, 100, 90, 85]
    },

    {
      title: 'Logins',
      value: '43,243',
      data: [65, 80, 82, 80, 81, 80, 75, 65, 45, 50, 45, 65, 50, 52, 48, 55, 50, 52, 65, 80]
    }

  ];
  updateGraph() {

    let filtered = this.allMetrics.filter(metric =>
      this.selectedCategories.includes(metric.title)
    );

    this.metrics = filtered.map(metric => {

      let newData = [...metric.data];

      // Period filter
      if (this.selectedPeriod === 'previous') {
        newData = newData.map(value => value * 0.8);
      }

      else if (this.selectedPeriod === 'year') {
        newData = newData.map(value => value * 1.2);
      }

      // Date range filter
      if (this.startDate && this.endDate) {

        const days = Math.max(
          1,
          Math.ceil(
            (this.endDate.getTime() - this.startDate.getTime())
            / (1000 * 60 * 60 * 24)
          )
        );

        const points = Math.min(30, Math.max(2, days));

        newData = Array.from({ length: points }, (_, index) => {
          const position = Math.floor(
            index * (metric.data.length - 1) / (points - 1)
          );

          return newData[position];
        });
      }

      return {
        ...metric,
        data: newData
      };

    });

    this.saveOverviewData();

  }
  saveOverviewData() {

    if (isPlatformBrowser(this.platformId)) {

      const overviewData = {
        selectedPeriod: this.selectedPeriod,
        selectedCategories: this.selectedCategories,
        startDate: this.startDate,
        endDate: this.endDate
      };

      localStorage.setItem(
        'overviewData',
        JSON.stringify(overviewData)
      );

    }

  }
  loadOverviewData() {

    if (isPlatformBrowser(this.platformId)) {

      const savedData = localStorage.getItem('overviewData');

      if (savedData) {

        const data = JSON.parse(savedData);

        this.selectedPeriod = data.selectedPeriod;
        this.selectedCategories = data.selectedCategories;

        this.startDate = data.startDate
          ? new Date(data.startDate)
          : this.startDate;

        this.endDate = data.endDate
          ? new Date(data.endDate)
          : this.endDate;

      }

    }

  }

  getLinePoints(data: number[]): string {

    const width = 300;
    const height = 110;

    return data.map((value, index) => {

      const x = (index / (data.length - 1)) * width;
      const y = height - (value / 110) * height;

      return `${x},${y}`;

    }).join(' ');

  }

  getAreaPoints(data: number[]): string {

    return `0,110 ${this.getLinePoints(data)} 300,110`;

  }

  rowsRead: number = 643015;

  usage = 68.1;


  usageItems = [
    {
      name: 'Rows read',
      value: 48.1,
      limit: 100,
      unit: '100M'
    },
    {
      name: 'Rows written',
      value: 78.3,
      limit: 100,
      unit: '100M'
    },
    {
      name: 'Storage',
      value: 5.2,
      limit: 20,
      unit: 'GB'
    }


  ];



}
