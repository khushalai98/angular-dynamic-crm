import { Routes } from '@angular/router';
import { SettingsComponent } from './Pages/settings/settings.component';
import { AddnewuserComponent } from './Pages/addnewuser/addnewuser.component';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';
import { LayoutComponent } from './Layout/layout.component';
import { TeamComponent } from './Pages/team/team.component';
import { WorksspaceComponent } from './Pages/worksspace/worksspace.component';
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
           

        ]
    },

            {
                path: 'team', component: TeamComponent
            },

];

