
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';

interface Integration {
  id: number;
  name: string;
  logo: string;
  connected: boolean;
  color: string;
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
    MatInputModule,
    MatMenuModule,
    MatBadgeModule
  ],
  templateUrl: './integrat.component.html',
  styleUrl: './integrat.component.scss'
})
export class IntegratComponent {

  searchTerm = '';
  integrations: Integration[] = [
    {
      id: 1,
      name: 'Google Drive',
      logo: 'https://cdn.simpleicons.org/googledrive/4285F4',
      connected: false,
      color: 'google'
    },

    {
      id: 2,
      name: 'Slack',
      logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/slack.svg',
      connected: false,
      color: 'slack'
    },
    {
      id: 3,
      name: 'GitHub',
      logo: 'https://cdn.simpleicons.org/github/181717',
      connected: false,
      color: 'github'
    },
    {
      id: 4,
      name: 'Notion',
      logo: 'https://cdn.simpleicons.org/notion/000000',
      connected: false,
      color: 'notion'
    },
    {
      id: 5,
      name: 'Figma',
      logo: 'https://cdn.simpleicons.org/figma/F24E1E',
      connected: false,
      color: 'figma'
    },
    {
      id: 6,
      name: 'Stripe',
      logo: 'https://cdn.simpleicons.org/stripe/635BFF',
      connected: false,
      color: 'stripe'
    }
  ];

  get filteredIntegrations(): Integration[] {
    const search = this.searchTerm.toLowerCase();
    return this.integrations.filter(item =>
      item.name.toLowerCase().includes(search)
    );
  }

  get connectedCount(): number {
    return this.integrations.filter(
      item => item.connected
    ).length;
  }

  toggleConnection(item: Integration) {
    item.connected = !item.connected;
  }
}
