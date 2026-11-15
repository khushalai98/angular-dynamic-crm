import { Routes } from '@angular/router';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';

export const routes: Routes = [
    {
        path: '', component: OverviewComponent, pathMatch:'full'
    },
    {
        path: 'details', component: DetailsComponent
    }
];
