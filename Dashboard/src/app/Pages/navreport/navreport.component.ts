import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navreport',
  standalone: true,
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navreport.component.html',
  styleUrl: './navreport.component.scss'
})
export class NavreportComponent {

}
