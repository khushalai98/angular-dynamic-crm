import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';

interface Permissions {
  read: boolean;
  write: boolean;
  manage: boolean;
}

interface Integration {
  id: number;
  name: string;
  logo: string;
  description: string;
  connected: boolean;
  syncStatus: string;
  lastSync: string;
  permissions: Permissions;
}

interface Profile {
  name: string;
  email: string;
}

interface Preferences {
  emailNotifications: boolean;
  pushNotifications: boolean;
  weeklyReports: boolean;
}

@Component({
  selector: 'app-integrat',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatSlideToggleModule,
    MatTooltipModule
  ],
  templateUrl: './integrat.component.html',
  styleUrl: './integrat.component.scss'
})
export class IntegratComponent implements OnInit {

  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  private readonly integrationKey = 'dashboard_integrations';
  private readonly profileKey = 'dashboard_profile';
  private readonly preferencesKey = 'dashboard_preferences';
  private readonly passwordKey = 'dashboard_password';

  searchText = '';
  filter: 'all' | 'connected' | 'disconnected' = 'all';

  integrations: Integration[] = [
    {
      id: 1,
      name: 'Google Drive',
      logo: 'https://cdn.simpleicons.org/googledrive/4285F4',
      description: 'Store and share your files securely.',
      connected: false,
      syncStatus: 'Not synced',
      lastSync: 'Never synced',
      permissions: { read: true, write: false, manage: false }
    },
    {
      id: 2,
      name: 'Slack',
      logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/slack.svg',
      description: 'Connect your team conversations.',
      connected: false,
      syncStatus: 'Not synced',
      lastSync: 'Never synced',
      permissions: { read: true, write: false, manage: false }
    },
    {
      id: 3,
      name: 'GitHub',
      logo: 'https://cdn.simpleicons.org/github/181717',
      description: 'Manage your code repositories.',
      connected: false,
      syncStatus: 'Not synced',
      lastSync: 'Never synced',
      permissions: { read: true, write: false, manage: false }
    },
    {
      id: 4,
      name: 'Notion',
      logo: 'https://cdn.simpleicons.org/notion/000000',
      description: 'Organize your notes and projects.',
      connected: false,
      syncStatus: 'Not synced',
      lastSync: 'Never synced',
      permissions: { read: true, write: false, manage: false }
    },
    {
      id: 5,
      name: 'Figma',
      logo: 'https://cdn.simpleicons.org/figma/F24E1E',
      description: 'Collaborate on your design projects.',
      connected: false,
      syncStatus: 'Not synced',
      lastSync: 'Never synced',
      permissions: { read: true, write: false, manage: false }
    },
    {
      id: 6,
      name: 'Stripe',
      logo: 'https://cdn.simpleicons.org/stripe/635BFF',
      description: 'Manage payment-related information.',
      connected: false,
      syncStatus: 'Not synced',
      lastSync: 'Never synced',
      permissions: { read: true, write: false, manage: false }
    }
  ];

  showPermissions = false;
  selectedIntegration: Integration | null = null;

  permissionForm: Permissions = {
    read: true,
    write: false,
    manage: false
  };

  showProfile = false;
  profileTab: 'profile' | 'password' | 'preferences' = 'profile';

  profile: Profile = {
    name: 'Admin',
    email: 'admin@example.com'
  };

  passwordForm = {
    current: '',
    newPassword: '',
    confirm: ''
  };

  passwordError = '';

  preferences: Preferences = {
    emailNotifications: true,
    pushNotifications: true,
    weeklyReports: false
  };

  ngOnInit(): void {
    this.loadIntegrations();
    this.loadProfile();
    this.loadPreferences();
  }

  get filteredIntegrations(): Integration[] {
    return this.integrations.filter(item => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(this.searchText.toLowerCase().trim());

      const matchesFilter =
        this.filter === 'all' ||
        (this.filter === 'connected' && item.connected) ||
        (this.filter === 'disconnected' && !item.connected);

      return matchesSearch && matchesFilter;
    });
  }

  get connectedCount(): number {
    return this.integrations.filter(item => item.connected).length;
  }

  setFilter(value: 'all' | 'connected' | 'disconnected'): void {
    this.filter = value;
  }

  toggleConnection(item: Integration): void {
    item.connected = !item.connected;
    item.syncStatus = 'Not synced';
    item.lastSync = 'Never synced';

    this.saveIntegrations();
  }

  syncIntegration(item: Integration): void {
    if (!item.connected) return;

    item.syncStatus = 'Synced';
    item.lastSync = new Date().toLocaleString();

    this.saveIntegrations();
  }

  resetIntegrations(): void {
    const confirmReset = confirm(
      'Are you sure you want to reset all integrations?'
    );

    if (!confirmReset) return;

    this.integrations = this.integrations.map(item => ({
      ...item,
      connected: false,
      syncStatus: 'Not synced',
      lastSync: 'Never synced',
      permissions: {
        read: true,
        write: false,
        manage: false
      }
    }));

    this.filter = 'all';
    this.searchText = '';

    this.saveIntegrations();
    alert('All integrations have been reset.');
  }

  openPermissions(item: Integration): void {
    this.selectedIntegration = item;
    this.permissionForm = { ...item.permissions };
    this.showPermissions = true;
  }

  savePermissions(): void {
    if (!this.selectedIntegration) return;

    this.selectedIntegration.permissions = {
      ...this.permissionForm
    };

    this.saveIntegrations();
    this.closePermissions();
  }

  closePermissions(): void {
    this.showPermissions = false;
    this.selectedIntegration = null;
  }

  private saveIntegrations(): void {
    if (!this.isBrowser) return;

    localStorage.setItem(
      this.integrationKey,
      JSON.stringify(this.integrations)
    );
  }

  private loadIntegrations(): void {
    if (!this.isBrowser) return;

    const savedData = localStorage.getItem(this.integrationKey);
    if (!savedData) return;

    try {
      const savedIntegrations: Integration[] = JSON.parse(savedData);

      this.integrations = this.integrations.map(defaultItem => {
        const savedItem = savedIntegrations.find(
          item => item.id === defaultItem.id
        );

        return savedItem
          ? {
              ...defaultItem,
              ...savedItem,
              logo: defaultItem.logo,
              permissions: {
                ...defaultItem.permissions,
                ...(savedItem.permissions || {})
              }
            }
          : defaultItem;
      });
    } catch {
      localStorage.removeItem(this.integrationKey);
    }
  }

  openProfile(tab: 'profile' | 'password' | 'preferences'): void {
    this.profileTab = tab;
    this.passwordError = '';
    this.showProfile = true;
  }

  closeProfile(): void {
    this.showProfile = false;
    this.passwordError = '';

    this.passwordForm = {
      current: '',
      newPassword: '',
      confirm: ''
    };
  }

  saveProfile(): void {
    const name = this.profile.name.trim();
    const email = this.profile.email.trim();

    if (!name) {
      alert('Please enter your name.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    this.profile.name = name;
    this.profile.email = email;

    if (this.isBrowser) {
      localStorage.setItem(this.profileKey, JSON.stringify(this.profile));
    }

    alert('Profile saved successfully.');
    this.closeProfile();
  }

  private loadProfile(): void {
    if (!this.isBrowser) return;

    const savedProfile = localStorage.getItem(this.profileKey);

    if (savedProfile) {
      try {
        this.profile = {
          ...this.profile,
          ...JSON.parse(savedProfile)
        };
      } catch {
        localStorage.removeItem(this.profileKey);
      }
    }
  }

  changePassword(): void {
    this.passwordError = '';

    const current = this.passwordForm.current;
    const newPassword = this.passwordForm.newPassword;
    const confirm = this.passwordForm.confirm;

    if (!current || !newPassword || !confirm) {
      this.passwordError = 'Please fill all password fields.';
      return;
    }

    const savedPassword = this.isBrowser
      ? localStorage.getItem(this.passwordKey) || 'Admin@123'
      : 'Admin@123';

    if (current !== savedPassword) {
      this.passwordError = 'Current password is incorrect.';
      return;
    }

    if (
      newPassword.length < 8 ||
      !/[A-Z]/.test(newPassword) ||
      !/[a-z]/.test(newPassword) ||
      !/[0-9]/.test(newPassword)
    ) {
      this.passwordError =
        'Use at least 8 characters with uppercase, lowercase and a number.';
      return;
    }

    if (newPassword !== confirm) {
      this.passwordError = 'Passwords do not match.';
      return;
    }

    if (this.isBrowser) {
      localStorage.setItem(this.passwordKey, newPassword);
    }

    alert('Password updated successfully.');
    this.closeProfile();
  }

  savePreferences(): void {
    if (this.isBrowser) {
      localStorage.setItem(
        this.preferencesKey,
        JSON.stringify(this.preferences)
      );
    }

    alert('Preferences saved successfully.');
    this.closeProfile();
  }

  private loadPreferences(): void {
    if (!this.isBrowser) return;

    const savedPreferences = localStorage.getItem(this.preferencesKey);

    if (savedPreferences) {
      try {
        this.preferences = {
          ...this.preferences,
          ...JSON.parse(savedPreferences)
        };
      } catch {
        localStorage.removeItem(this.preferencesKey);
      }
    }
  }
}
