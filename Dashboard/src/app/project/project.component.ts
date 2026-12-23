import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddFormComponent } from '../add-form/add-form.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { ProjectDetailsComponent } from '../project-details/project-details.component';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [MatDialogModule, CommonModule, FormsModule, MatButtonModule, ProjectDetailsComponent],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss'
})
export class ProjectComponent implements OnInit {

  projects: any[] = [];

  constructor(private dialog: MatDialog, @Inject(PLATFORM_ID) private platformId: Object) { }


  ngOnInit() {
    this.loadProjects();
  }
  loadProjects() {

    if (isPlatformBrowser(this.platformId)) {

      const data = localStorage.getItem('projects');

      this.projects = data ? JSON.parse(data) : [];

    }

  }

  // openForm() {

  //   const dialogRef = this.dialog.open(AddFormComponent, {
  //     width: '900px',
  //     height: '550px'
  //   });


  //   dialogRef.afterClosed().subscribe((result: boolean) => {

  //     // Step 3: Reload projects after saving
  //     if (result === true) {
  //       this.loadProjects();
  //     }

  //   });

  // }

  openForm() {

    const dialogRef = this.dialog.open(AddFormComponent, {
      width: '900px',
      maxWidth: '95vw',
      height: '550px',
      maxHeight: '90vh',
      panelClass: 'project-dialog',
      autoFocus: false
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {

      if (result === true) {
        this.loadProjects();
      }

    });

  }
  // editProject(project: any) {

  //   const dialogRef = this.dialog.open(AddFormComponent, {
  //     width: '900px',
  //     height: '550px',
  //     data: project
  //   });

  //   dialogRef.afterClosed().subscribe((result) => {

  //     if (result === true) {
  //       this.loadProjects();
  //     }

  //   });

  // }
  editProject(project: any) {

    const dialogRef = this.dialog.open(AddFormComponent, {
      width: '900px',
      maxWidth: '95vw',
      height: '550px',
      maxHeight: '90vh',
      panelClass: 'project-dialog',
      autoFocus: false,
      data: project
    });

    dialogRef.afterClosed().subscribe((result) => {

      if (result === true) {
        this.loadProjects();
      }

    });

  }

  openprojectdetails(project: any) {

    const dialogRef = this.dialog.open(ProjectDetailsComponent, {
      width: '800px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      data: project
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.loadProjects();
      }
    });
  }

  updateStatus(project: any, newStatus: string) {

    if (project.status === newStatus) {
      return;
    }

    const currentDate = new Date().toISOString();

    // Update current status
    project.status = newStatus;

    // Update status date
    project.statusUpdatedAt = currentDate;

    // Create history if not available
    if (!project.statusHistory) {
      project.statusHistory = [];
    }

    // Add new status in history
    project.statusHistory.push({
      status: newStatus,
      date: currentDate
    });

    // Save in LocalStorage
    localStorage.setItem(
      'projects',
      JSON.stringify(this.projects)
    );

    console.log('Updated Status:', project.status);
    console.log('Status History:', project.statusHistory);

  }
}



