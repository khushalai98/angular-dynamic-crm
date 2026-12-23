import { Routes } from '@angular/router';
import { SettingsComponent } from './Pages/settings/settings.component';
import { WorksspaceComponent } from './Pages/worksspace/worksspace.component';
import { AddnewuserComponent } from './Pages/addnewuser/addnewuser.component';
import { LayoutComponent } from './Layout/layout.component';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';
import { ProfileComponent } from './profile/profile.component';
import { ProjectComponent } from './project/project.component';
import { HelpSComponent } from './help-s/help-s.component';
import { AddFormComponent } from './add-form/add-form.component';
import { ProjectDetailsComponent } from './project-details/project-details.component';

// import { OverviewComponent } from './overview/overview.component';
// import { DetailsComponent } from './details/details.component';
// import { SettingsComponent } from './settings/settings.component';


export const routes: Routes = [

    {
        path: '', component: LayoutComponent,

        children: [

            //  { path: '', component: OverviewComponent },
            // { path: 'details', component: DetailsComponent },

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
                path: 'profile', component: ProfileComponent
            },
            {
                path: 'project', component: ProjectComponent
            },
            {
                path: 'help-s', component: HelpSComponent
            },
            {
                path:'add-form', component:AddFormComponent
            },
            {
                path:'project-details', component:ProjectDetailsComponent
            }

        ]
    }
];

