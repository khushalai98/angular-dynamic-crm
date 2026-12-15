import { Component, inject, OnInit, PLATFORM_ID, Output, EventEmitter } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import {
  WorkshopComponent,
  Workspace
} from '../workshop/workshop.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatMenuModule,
    MatDividerModule,
    MatDialogModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {

  @Output() closeSidebar = new EventEmitter<void>();
  private dialog = inject(MatDialog);
  private platformId = inject(PLATFORM_ID);

  showWorkspaces = false;
  workspaces: Workspace[] = [];

  selectedTheme: 'light' | 'dark' | 'system' = 'light';
  selectedWorkspace = 'Data Analytics';

  menuItems = [
    { name: 'Overview', icon: 'home', path: '/' },
    { name: 'Details', icon: 'list_alt', path: '/details' },
    { name: 'Settings', icon: 'settings', path: '/settings' },
  ];

  shortcuts = [
    { name: 'Add new user', icon: 'person_add', path: '/addnewuser' },
    { name: 'Workspace usage', icon: 'analytics', path: '/worksspace' },
    { name: 'Cost spend control', icon: 'account_balance', path: '/settings' }
  ];
  Acme = [
     { name: 'Analytics', icon: 'analytics', path: '/analytics' },
    { name: 'Notification', icon: 'notifications', path: '/notification' },
    { name: 'Integrations', icon: 'extension', path: '/integrations' },
  ];
   
  

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {

      this.workspaces = JSON.parse(
        localStorage.getItem('workspaces') || '[]'
      );

      const theme = localStorage.getItem('app-theme');

      if (theme === 'light' || theme === 'dark' || theme === 'system') {
        this.selectedTheme = theme;
      }
      this.applyTheme();
    }
  }

  toggleWorkspaces() {
    this.showWorkspaces = !this.showWorkspaces;
  }
  selectWorkspace(name: string) {
    this.selectedWorkspace = name;
    this.showWorkspaces = false;
  }
  closeSidebarMenu() {
    this.closeSidebar.emit();
  }
  openAddWorkspace() {
    if (this.workspaces.length >= 9) return;

    this.dialog.open(WorkshopComponent, {
      width: '820px',
      maxWidth: '95%',
      data: { workspaceCount: this.workspaces.length }
    }).afterClosed().subscribe((workspace: Workspace | undefined) => {

      if (workspace) {
        this.workspaces.push(workspace);

        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem(
            'workspaces',
            JSON.stringify(this.workspaces)
          );
        }
      }

    });
  }

  setTheme(theme: 'light' | 'dark' | 'system') {
    this.selectedTheme = theme;

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('app-theme', theme);
    }

    this.applyTheme();
  }

  applyTheme() {
    if (isPlatformBrowser(this.platformId)) {

      const dark =
        this.selectedTheme === 'dark' ||
        (
          this.selectedTheme === 'system' &&
          window.matchMedia('(prefers-color-scheme: dark)').matches
        );

      document.documentElement.classList.toggle('dark-theme', dark);
    }
  }
}