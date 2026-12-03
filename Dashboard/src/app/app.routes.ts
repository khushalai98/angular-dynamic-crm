import { Routes } from '@angular/router';
import { SettingsComponent } from './Pages/settings/settings.component';
import { WorksspaceComponent } from './Pages/worksspace/worksspace.component';
import { AddnewuserComponent } from './Pages/addnewuser/addnewuser.component';
import { LayoutComponent } from './Layout/layout.component';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';

// import { OverviewComponent } from './overview/overview.component';
// import { DetailsComponent } from './details/details.component';
// import { SettingsComponent } from './settings/settings.component';


export const routes: Routes = [

    {
        path: '', component: LayoutComponent,
    
    children: [
<<<<<<< HEAD
            { path: 'settings', component: SettingsComponent }
=======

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
        path: '', component: OverviewComponent, pathMatch:'full'
    },
    {
        path: 'details', component: DetailsComponent
    }

>>>>>>> 24dd330e669145eee53c9f920f0082fe14ce3e7a
        ]
    }
];

