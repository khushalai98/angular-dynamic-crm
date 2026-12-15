import { Routes } from '@angular/router';
import { SettingsComponent } from './Pages/settings/settings.component';
import { AddnewuserComponent } from './Pages/addnewuser/addnewuser.component';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';
import { LayoutComponent } from './layout/layout.component';
import { IntegratComponent } from './integrat/integrat.component';
import { NotificationComponent } from './notification/notification.component';
import { AnalyticsComponent } from './analytics/analytics.component';
export const routes: Routes = [

    {
        path: '', component: LayoutComponent,

        children: [

            {
                path: 'settings', component: SettingsComponent
            },

            // {
            //     path: 'worksspace', component: WorksspaceComponent
            // },

            {
                path: 'addnewuser', component: AddnewuserComponent
            },
            {
                path: '', component: OverviewComponent, pathMatch: 'full'
            },
            {
                path: 'details', component: DetailsComponent
            },
            {
                path: 'analytics', component: AnalyticsComponent
            },
            {
                path: 'integrations', component: IntegratComponent
            },
            {
                path: 'notification', component: NotificationComponent
            },


        ]
    }
];

