
import { Component, Input} from '@angular/core';
import { RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-navsetting',
  standalone: true,
 imports: [RouterLink,RouterLinkActive],
  templateUrl: './navsetting.component.html',
  styleUrl: './navsetting.component.scss'
})
export class NavsettingComponent {
  
}
