import { Routes } from '@angular/router';
import { SettingsComponent } from './Pages/settings/settings.component';
import { AddnewuserComponent } from './Pages/addnewuser/addnewuser.component';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';
import { LayoutComponent } from './Layout/layout.component';
import { TeamComponent } from './Pages/team/team.component';
import { WorksspaceComponent } from './Pages/worksspace/worksspace.component';
import { ReportComponent } from './Pages/report/report.component';
import { FinancialComponent } from './Pages/financial/financial.component';
import { PerformanceComponent } from './Pages/performance/performance.component';
import { UsageComponent } from './Pages/usage/usage.component';
import { ActivitylogComponent } from './Pages/activitylog/activitylog.component';
import { MembersComponent } from './Pages/members/members.component';
import { IntegrationComponent } from './Pages/integration/integration.component';

import { AnalyticalComponent } from './Pages/analytical/analytical.component';
import { AnalyticsComponent } from './analytics/analytics.component';
export const routes: Routes = [

    {
        path: '', component: LayoutComponent,

        children: [

            {
                path: 'settings', component: SettingsComponent
            },

            {
                path: 'worksspace', component: WorksspaceComponent
            },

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
                path: 'team', component: TeamComponent,
            },

            {
                path: 'report',
                component: ReportComponent,
                children: [
                    { path: '', redirectTo: 'usage', pathMatch: 'full' },
                    { path: 'usage', component: UsageComponent },
                    { path: 'performance', component: PerformanceComponent },
                    { path: 'financial', component: FinancialComponent }
                ]
            },

            {
                path: 'activitylog', component: ActivitylogComponent
            },

            {
                path: 'members', component: MembersComponent
            },

            {
                path: 'integration', component: IntegrationComponent
            },

            {
                path: 'analytical', component: AnalyticalComponent
            },

           {
                path: 'analytics', component: AnalyticsComponent
            },
        ]
    },

];

