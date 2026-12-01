import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';



@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [MatCardModule, MatProgressBarModule, CommonModule],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss'
})
export class OverviewComponent {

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
