import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

interface User {
  id: number;
  name: string;
  designation: string;
  initials: string;
  role: string;
  color: string;
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './team.component.html',
  styleUrl: './team.component.scss'
})
export class TeamComponent {

users: User[] = [
  { id: 1, name: 'Ayesha Ahmed', designation: 'Product Designer', initials: 'AA', role: 'Viewer', color: '#B794F4' },
  { id: 2, name: 'Rohan Kapoor', designation: 'Frontend Developer', initials: 'RK', role: 'Viewer', color: '#C4A1E8' },
  { id: 3, name: 'Sara Malik', designation: 'Backend Developer', initials: 'SM', role: 'Member', color: '#8BB8F9' },
  { id: 4, name: 'Danish Ali', designation: 'Product Manager', initials: 'DA', role: 'Contributor', color: '#F2C078' },
  { id: 5, name: 'Neha Patel', designation: 'QA Engineer', initials: 'NP', role: 'Viewer', color: '#9ACD9A' }
];

}
