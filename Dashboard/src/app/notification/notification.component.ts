import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';

interface NotificationItem {
  id: number;
  title: string;
  message: string;
  time: string;
  icon: string;
  type: string;
  read: boolean;
}

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule
  ],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent {

  searchTerm = '';
  notifications: NotificationItem[] = [
    {
      id: 1,
      title: 'New user registered',
      message: 'A new user, Alex Kim, has joined your platform.',
      time: '2m ago',
      icon: 'person_add',
      type: 'info',
      read: false
    },
    {
      id: 2,
      title: 'Project updated',
      message: 'The Marketing Website project was updated.',
      time: '1h ago',
      icon: 'check_circle',
      type: 'success',
      read: false
    },
    {
      id: 3,
      title: 'Storage usage warning',
      message: 'You are using 85% of your storage limit.',
      time: '3h ago',
      icon: 'warning',
      type: 'warning',
      read: false
    },
    {
      id: 4,
      title: 'New feature available',
      message: 'Try out the new analytics dashboard.',
      time: '1d ago',
      icon: 'campaign',
      type: 'purple',
      read: true
    }
  ];

  get unreadCount(): number {
    return this.notifications.filter(item => !item.read).length;
  }

  get filteredNotifications(): NotificationItem[] {
    const search = this.searchTerm.toLowerCase();

    return this.notifications.filter(item =>
      item.title.toLowerCase().includes(search) ||
      item.message.toLowerCase().includes(search)
    );
  }

  markAsRead(item: NotificationItem) {
    item.read = true;
  }

  markAllAsRead() {
    this.notifications.forEach(item => {
      item.read = true;
    });
  }
}
