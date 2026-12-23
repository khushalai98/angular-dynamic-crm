import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-activitylog',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './activitylog.component.html',
  styleUrl: './activitylog.component.scss'
})
export class ActivitylogComponent {

}
