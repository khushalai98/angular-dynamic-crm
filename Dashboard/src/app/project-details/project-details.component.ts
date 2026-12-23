
import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { AddFormComponent } from '../add-form/add-form.component';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatDialogModule],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.scss'
})
export class ProjectDetailsComponent {

  constructor(@Inject(MAT_DIALOG_DATA) public project: any, private dialogRef: MatDialogRef<ProjectDetailsComponent>, private dialog: MatDialog) { }

  deleteProject() {

    const confirmDelete = confirm(
      'Are you sure you want to delete this project?'
    );

    if (confirmDelete) {

      let projects = JSON.parse(
        localStorage.getItem('projects') || '[]'
      );

      projects = projects.filter((p: any) =>
        p.projectName !== this.project.projectName
      );

      localStorage.setItem('projects', JSON.stringify(projects));

      alert('Project deleted successfully!');

      this.dialogRef.close(true);

    }

  }

  editProject() {

    const editDialog = this.dialog.open(AddFormComponent, {
      width: '900px',
      height: '550px',
      data: this.project
    });

    editDialog.afterClosed().subscribe((result) => {

      if (result === true) {
        this.dialogRef.close(true);
      }

    });

  }
}
