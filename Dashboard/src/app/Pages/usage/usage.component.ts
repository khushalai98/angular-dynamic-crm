
import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef,
  OnDestroy,
} from '@angular/core';

import Chart from 'chart.js/auto';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-usage',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './usage.component.html',
  styleUrl: './usage.component.scss'
})

export class UsageComponent implements AfterViewInit, OnDestroy {

  @ViewChild('usageChart')
  chartCanvas!: ElementRef<HTMLCanvasElement>;

  chart!: Chart;

  ngAfterViewInit(): void {

    const canvas = this.chartCanvas.nativeElement;

    this.chart = new Chart(canvas, {
      type: 'bar',

      data: {
        labels: this.usageData[this.selectedPeriod].labels,
        datasets: [{
          label: 'Monthly Usage',
          data: this.usageData[this.selectedPeriod].values,
          backgroundColor: '#0284c7',
          borderRadius: 6,
          barThickness: 30
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            display: true
          }
        },

        scales: {
          y: {
            min: 0,
            max: 100,

            ticks: {
              stepSize: 25,
              callback: (value) => value + '%'
            }
          }
        }
      }
    });

  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  projects = [
    { id: 1, name: 'Marketing Website', percentage: 32 },
    { id: 2, name: 'Analytics Dashboard', percentage: 28 },
    { id: 3, name: 'Mobile App', percentage: 22 },
    { id: 4, name: 'Others', percentage: 18 }
  ];
  

  selectedPeriod = '6';

  usageData: any = {
    '3': {
      labels: ['Apr', 'May', 'Jun'],
      values: [45, 70, 95]
    },

    '6': {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      values: [40, 65, 50, 85, 70, 95]
    },

    '12': {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      values: [35, 45, 55, 48, 60, 52, 40, 65, 50, 85, 70, 95]
    }
  };

  updateChart(): void {
    if (!this.chart) return;

    const selectedData = this.usageData[this.selectedPeriod];

    this.chart.data.labels = selectedData.labels;
    this.chart.data.datasets[0].data = selectedData.values;
    this.chart.update();
  }

}
