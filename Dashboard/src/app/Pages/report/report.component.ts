import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavreportComponent } from '../navreport/navreport.component';
import { UsageComponent } from '../usage/usage.component';
@Component({
  selector: 'app-report',
  standalone: true,
  imports: [SharedModule, RouterLink, RouterLinkActive, NavreportComponent],
  templateUrl: './report.component.html',
  styleUrl: './report.component.scss'
})
export class ReportComponent {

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

changePeriod(): void {
  console.log('Selected period:', this.selectedPeriod);
}
  activeUsageComponent?: UsageComponent;

onActivate(component: any): void {
  if (component instanceof UsageComponent) {
    this.activeUsageComponent = component;
    component.selectedPeriod = this.selectedPeriod;
    component.updateChart();
  } else {
    this.activeUsageComponent = undefined;
  }
}

updatePeriod(): void {
  if (this.activeUsageComponent) {
    this.activeUsageComponent.selectedPeriod = this.selectedPeriod;
    this.activeUsageComponent.updateChart();
  }
}
}
