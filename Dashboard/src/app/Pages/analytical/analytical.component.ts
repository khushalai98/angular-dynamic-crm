import {
  Component,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  ElementRef
} from '@angular/core';

import Chart from 'chart.js/auto';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-analytical',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './analytical.component.html',
  styleUrl: './analytical.component.scss'
})

export class AnalyticalComponent implements AfterViewInit, OnDestroy {

  selectedPeriod: number = 7;

updatePeriod(): void {
    const today = new Date();
    const endDate = new Date(today);
    const startDate = new Date(today);

    startDate.setDate(today.getDate() - this.selectedPeriod);

    if (this.selectedPeriod === 14) {
        endDate.setDate(today.getDate() - 7);
        startDate.setDate(today.getDate() - 14);
    } 
    else if (this.selectedPeriod === 21) {
        endDate.setDate(today.getDate() - 14);
        startDate.setDate(today.getDate() - 21);
    }
    else if (this.selectedPeriod === 30) {
        endDate.setDate(today.getDate() - 21);
        startDate.setDate(today.getDate() - 30);
    }

    console.log('From:', startDate);
    console.log('To:', endDate);
}

  @ViewChild('userGrowthCanvas')
  userGrowthCanvas!: ElementRef<HTMLCanvasElement>;

  @ViewChild('trafficCanvas')
  trafficCanvas!: ElementRef<HTMLCanvasElement>;

  userChart?: Chart;
  trafficChart?: Chart;

  ngAfterViewInit(): void {
    this.createUserGrowthChart();
    this.createTrafficChart();
  }

  createUserGrowthChart(): void {

    this.userChart = new Chart(
      this.userGrowthCanvas.nativeElement,
      {
        type: 'line',

        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

          datasets: [{
            label: 'Users',
            data: [1200, 1800, 1600, 2500, 2800, 3600],

            borderColor: '#635bdb',
            backgroundColor: 'rgba(99, 91, 219, 0.10)',

            fill: true,
            tension: 0.4,
            pointRadius: 3
          }]
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,

          plugins: {
            legend: {
              display: false
            }
          }
        }
      }
    );
  }

  createTrafficChart(): void {

    this.trafficChart = new Chart(
      this.trafficCanvas.nativeElement,
      {
        type: 'doughnut',

        data: {
          labels: ['Direct', 'Search', 'Referral'],

          datasets: [{
            data: [52, 32, 16],

            backgroundColor: [
              '#635bdb',
              '#22c55e',
              '#f59e0b'
            ],

            borderWidth: 0
          }]
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,

          plugins: {
            legend: {
              position: 'bottom'
            }
          },

          cutout: '65%'
        }
      }
    );
  }

  ngOnDestroy(): void {
    this.userChart?.destroy();
    this.trafficChart?.destroy();
  }
}