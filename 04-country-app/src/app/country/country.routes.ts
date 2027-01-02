import { CountryPageComponent } from './pages/country-page-component/country-page-component';
import { Routes } from '@angular/router';
import { CountryLayoutComponent } from './layouts/country-layout-component/country-layout-component';
import { ByCapitalPageComponent } from './pages/by-capital-page-component/by-capital-page-component';
import { ByCountryPageComponent } from './pages/by-country-page/by-country-page';
import { ByRegionPageComponent } from './pages/by-region-page/by-region-page';

export const countryRoutes: Routes = [
    {
        path: '',
        component: CountryLayoutComponent,
        children: [
            {
                path: 'by-capital',
                component: ByCapitalPageComponent
            },
            {
                path: 'by-country',
                component: ByCountryPageComponent
            },
            {
                path: 'by-region',
                component: ByRegionPageComponent
            },
            {
                path: 'by/:code',
                component: CountryPageComponent
            },
            
            {
                path: '**',
                redirectTo: 'by-capital'
            }
        ]
    },

];

export default countryRoutes;