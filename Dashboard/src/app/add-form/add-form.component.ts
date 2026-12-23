import { Component, Inject, Optional } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-add-form',
  standalone: true,
  imports: [MatDatepickerModule, MatFormFieldModule, MatNativeDateModule, FormsModule, MatInputModule],
  templateUrl: './add-form.component.html',
  styleUrl: './add-form.component.scss'
})
export class AddFormComponent {
  isEditMode = false;

  project: any = {
    projectName: '',
    description: '',
    category: '',
    status: '',
    startDate: null as Date | null,
    endDate: null as Date | null,
    members: ''
  };


  constructor(
    @Optional() public dialogRef: MatDialogRef<AddFormComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public data: any
  ) {

    if (data) {

      this.isEditMode = true;

      this.project = {
        ...data,
        startDate: data.startDate
          ? new Date(data.startDate)
          : null,

        endDate: data.endDate
          ? new Date(data.endDate)
          : null
      };

    }

  }
  
  saveProject(form: NgForm) {

    if (form.invalid) {
      return;
    }

    let projects = JSON.parse(
      localStorage.getItem('projects') || '[]'
    );

    const currentDate = new Date().toISOString();

    // EDIT EXISTING PROJECT

    if (this.isEditMode) {

      const index = projects.findIndex(
        (p: any) => p.id === this.data.id
      );

      if (index === -1) {
        alert('Project not found!');
        return;
      }

      const oldProject = projects[index];

      const updatedProject = {
        ...oldProject,
        ...this.project,
        id: oldProject.id,
        createdAt: oldProject.createdAt
      };

      // Update status history only if status changes

      if (oldProject.status !== this.project.status) {

        updatedProject.statusUpdatedAt = currentDate;

        updatedProject.statusHistory = [
          ...(oldProject.statusHistory || []),
          {
            status: this.project.status,
            date: currentDate
          }
        ];

      } else {

        updatedProject.statusUpdatedAt =
          oldProject.statusUpdatedAt;

        updatedProject.statusHistory =
          oldProject.statusHistory || [];

      }

      projects[index] = updatedProject;

      localStorage.setItem(
        'projects',
        JSON.stringify(projects)
      );

      alert('Project updated successfully!');

      this.dialogRef.close(true);

    }

    // ADD NEW PROJECT

    else {

      const newProject = {
        id: Date.now(),
        ...this.project,
        createdAt: currentDate,
        statusUpdatedAt: currentDate,

        statusHistory: [
          {
            status: this.project.status,
            date: currentDate
          }
        ]
      };

      projects.push(newProject);

      localStorage.setItem(
        'projects',
        JSON.stringify(projects)
      );

      alert('Project saved successfully!');

      this.dialogRef.close(true);

    }
  }


  closeform() {
    this.dialogRef.close();
  }
}

