import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule, MatNavList } from '@angular/material/list';



@NgModule({
  imports: [
    CommonModule,
    MatIcon,
    MatFormField,
    MatInputModule,
    MatSelectModule,
    MatListModule,
    
  ],
    exports: [
    CommonModule,
    MatIcon,
    MatFormField,
    MatInputModule,
    MatSelectModule,
    MatListModule,
  ]
})
export class SharedModule { 
  
}
