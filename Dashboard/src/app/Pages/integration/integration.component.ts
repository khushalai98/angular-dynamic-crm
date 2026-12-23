import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';


interface Integration {
  id: number;
  name: string;
  logo: string;
  connected: boolean;
}

@Component({
  selector: 'app-integration',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './integration.component.html',
  styleUrl: './integration.component.scss'
})
export class IntegrationComponent {

  integrations: Integration[] = [
    {
      id: 1,
      name: 'Google Drive',
      logo: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/google-drive.svg',
      connected: false
    },
    {
      id: 2,
      name: 'Slack',
      logo: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/slack.svg',
      connected: false
    },
    {
      id: 3,
      name: 'GitHub',
      logo: 'https://cdn.simpleicons.org/github',
      connected: false
    },
    {
      id: 4,
      name: 'Notion',
      logo: 'https://cdn.simpleicons.org/notion',
      connected: false
    },
    {
      id: 5,
      name: 'Figma',
      logo: 'https://brandlogos.sgp1.digitaloceanspaces.com/svg/logos/figma.svg',
      connected: false
    },
    {
      id: 6,
      name: 'Stripe',
      logo: 'https://cdn.simpleicons.org/stripe',
      connected: false
    }
  ];

  connectIntegration(integration: Integration): void {
    integration.connected = true;
  }

  disconnectIntegration(integration: Integration): void {
    integration.connected = false;
  }

  manageIntegration(integration: Integration): void {
    alert('Managing ' + integration.name);
  }
 
}
