import { Routes } from '@angular/router';
import { SettingsComponent } from './Pages/settings/settings.component';
import { WorksspaceComponent } from './Pages/worksspace/worksspace.component';
import { AddnewuserComponent } from './Pages/addnewuser/addnewuser.component';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';
import { MembersComponent } from './Pages/members/members.component';
import { LayoutComponent } from './Layout/layout.component';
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
                path: 'members', component: MembersComponent
            },
];

