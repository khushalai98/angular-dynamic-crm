import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';

interface NotificationItem {
  id: number;
  title: string;
  message: string;
  time: string;
  icon: string;
  type: string;
  read: boolean;
}

interface Profile {
  name: string;
  email: string;
}

interface Preferences {
  emailNotifications: boolean;
  pushNotifications: boolean;
  productUpdates: boolean;
}

type FilterType = 'all' | 'read' | 'unread';
type ProfileSection = 'profile' | 'password' | 'preferences';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatBadgeModule,
    MatSlideToggleModule,
    MatTooltipModule
  ],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent implements OnInit {

  private isBrowser: boolean;

  private notificationKey = 'dashboard_notifications';
  private profileKey = 'dashboard_profile';
  private preferenceKey = 'dashboard_preferences';
  private passwordKey = 'dashboard_password_hash';

  searchTerm = '';
  activeFilter: FilterType = 'all';

  showProfile = false;
  activeProfileSection: ProfileSection = 'profile';

  profileError = false;

  passwordError = '';
  passwordSuccess = '';

  passwordForm = {
    current: '',
    newPassword: '',
    confirm: ''
  };

  profile: Profile = {
    name: 'Admin',
    email: 'admin@example.com'
  };

  preferences: Preferences = {
    emailNotifications: true,
    pushNotifications: true,
    productUpdates: false
  };

  private readonly defaultNotifications: NotificationItem[] = [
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

  notifications: NotificationItem[] = [];

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    this.notifications = this.defaultNotifications.map(item => ({ ...item }));

    this.loadNotifications();
    this.loadProfile();
    this.loadPreferences();
  }

  // UNREAD COUNT
  get unreadCount(): number {
    return this.notifications.filter(item => !item.read).length;
  }

  // READ COUNT
  get readCount(): number {
    return this.notifications.filter(item => item.read).length;
  }

  // FILTER + SEARCH
  get filteredNotifications(): NotificationItem[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.notifications.filter(item => {

      const matchesSearch =
        item.title.toLowerCase().includes(search) ||
        item.message.toLowerCase().includes(search);

      const matchesFilter =
        this.activeFilter === 'all' ||
        (this.activeFilter === 'read' && item.read) ||
        (this.activeFilter === 'unread' && !item.read);

      return matchesSearch && matchesFilter;
    });
  }

  setFilter(filter: FilterType): void {
    this.activeFilter = filter;
  }

  // MARK ONE AS READ
  markAsRead(item: NotificationItem): void {
    item.read = true;
    this.saveNotifications();
  }

  // MARK ONE AS UNREAD
  markAsUnread(item: NotificationItem): void {
    item.read = false;
    this.saveNotifications();
  }

  // MARK ALL AS READ
  markAllAsRead(): void {
    this.notifications.forEach(item => item.read = true);
    this.saveNotifications();
  }

  // DISMISS NOTIFICATION
  dismissNotification(id: number): void {
    this.notifications = this.notifications.filter(
      item => item.id !== id
    );

    this.saveNotifications();
  }

  // RESET NOTIFICATIONS
  resetNotifications(): void {
    this.notifications = this.defaultNotifications.map(
      item => ({ ...item })
    );

    this.searchTerm = '';
    this.activeFilter = 'all';

    this.saveNotifications();
  }

  // SAVE NOTIFICATIONS
  private saveNotifications(): void {
    if (!this.isBrowser) return;

    localStorage.setItem(
      this.notificationKey,
      JSON.stringify(this.notifications)
    );
  }

  // LOAD NOTIFICATIONS
  private loadNotifications(): void {
    const saved = localStorage.getItem(this.notificationKey);

    if (!saved) return;

    try {
      const data: unknown = JSON.parse(saved);

      if (
        Array.isArray(data) &&
        data.every(item =>
          item &&
          typeof item.id === 'number' &&
          typeof item.title === 'string' &&
          typeof item.message === 'string' &&
          typeof item.read === 'boolean'
        )
      ) {
        this.notifications = data as NotificationItem[];
      }
    } catch {
      localStorage.removeItem(this.notificationKey);
    }
  }

  // OPEN PROFILE
  openProfile(section: ProfileSection = 'profile'): void {
    this.activeProfileSection = section;
    this.showProfile = true;
    this.profileError = false;
    this.passwordError = '';
    this.passwordSuccess = '';
  }

  closeProfile(): void {
    this.showProfile = false;
    this.profileError = false;
    this.clearPasswordForm();
  }

  // EMAIL VALIDATION
  isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  // SAVE PROFILE
  saveProfile(): void {
    this.profile.name = this.profile.name.trim();
    this.profile.email = this.profile.email.trim();

    if (
      !this.profile.name ||
      this.profile.name.length < 2 ||
      !this.isValidEmail(this.profile.email)
    ) {
      this.profileError = true;
      return;
    }

    this.profileError = false;

    if (this.isBrowser) {
      localStorage.setItem(
        this.profileKey,
        JSON.stringify(this.profile)
      );
    }

    this.closeProfile();
  }

  // LOAD PROFILE
  private loadProfile(): void {
    const saved = localStorage.getItem(this.profileKey);

    if (!saved) return;

    try {
      const data = JSON.parse(saved);

      if (
        typeof data.name === 'string' &&
        typeof data.email === 'string'
      ) {
        this.profile = data;
      }
    } catch {
      localStorage.removeItem(this.profileKey);
    }
  }

  // PASSWORD HASH
  private async hashPassword(password: string): Promise<string> {
    const data = new TextEncoder().encode(password);

    const hash = await crypto.subtle.digest('SHA-256', data);

    return Array.from(new Uint8Array(hash))
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  // CHANGE PASSWORD
  async changePassword(): Promise<void> {
    this.passwordError = '';
    this.passwordSuccess = '';

    const { current, newPassword, confirm } = this.passwordForm;

    if (!current || !newPassword || !confirm) {
      this.passwordError = 'All password fields are required.';
      return;
    }

    if (newPassword.length < 8) {
      this.passwordError = 'Password must contain at least 8 characters.';
      return;
    }

    if (!/[A-Z]/.test(newPassword) ||
        !/[a-z]/.test(newPassword) ||
        !/[0-9]/.test(newPassword)) {
      this.passwordError =
        'Use uppercase, lowercase and at least one number.';
      return;
    }

    if (newPassword !== confirm) {
      this.passwordError = 'New passwords do not match.';
      return;
    }

    if (current === newPassword) {
      this.passwordError =
        'New password must be different from current password.';
      return;
    }

    try {
      const savedHash = localStorage.getItem(this.passwordKey);
      const currentHash = await this.hashPassword(current);

      // First-time demo password
      if (savedHash) {
        if (currentHash !== savedHash) {
          this.passwordError = 'Current password is incorrect.';
          return;
        }
      } else if (current !== 'Admin@123') {
        this.passwordError = 'Default password is Admin@123.';
        return;
      }

      const newHash = await this.hashPassword(newPassword);

      localStorage.setItem(this.passwordKey, newHash);

      this.passwordSuccess = 'Password updated successfully!';

      this.clearPasswordForm();

    } catch {
      this.passwordError = 'Password update failed. Use a secure browser.';
    }
  }

  clearPasswordForm(): void {
    this.passwordForm = {
      current: '',
      newPassword: '',
      confirm: ''
    };
  }

  // SAVE PREFERENCES
  savePreferences(): void {
    if (!this.isBrowser) return;

    localStorage.setItem(
      this.preferenceKey,
      JSON.stringify(this.preferences)
    );
  }

  // LOAD PREFERENCES
  private loadPreferences(): void {
    const saved = localStorage.getItem(this.preferenceKey);

    if (!saved) return;

    try {
      const data = JSON.parse(saved);

      this.preferences = {
        emailNotifications: !!data.emailNotifications,
        pushNotifications: !!data.pushNotifications,
        productUpdates: !!data.productUpdates
      };
    } catch {
      localStorage.removeItem(this.preferenceKey);
    }
  }

}
