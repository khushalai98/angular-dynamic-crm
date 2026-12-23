import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { NavreportComponent } from '../Pages/navreport/navreport.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    MatIcon,
    MatFormField,
    MatInputModule,
    MatSelectModule,
    MatListModule,
    MatMenuModule, 
    MatButtonModule,
    RouterLink,
    RouterLinkActive,
    RouterModule,
    NavreportComponent,
    RouterOutlet,
    FormsModule,
 
  ],
    exports: [
    CommonModule,
    MatIcon,
    MatFormField,
    MatInputModule,
    MatSelectModule,
    MatListModule,
    MatMenuModule, 
    MatButtonModule,
    RouterLink,
    RouterLinkActive,
    RouterModule,
    NavreportComponent,
    RouterOutlet,
    FormsModule,

  
  ]
})
export class SharedModule { 
  
}
