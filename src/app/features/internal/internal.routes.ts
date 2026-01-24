import { Routes } from '@angular/router';
import { Internal } from './internal';
import NotFound from 'src/app/features/common/pages/notfound/notfound';

export const InternalRoutes: Routes = [
    {
        path: 'internal-area',
        component: Internal,
        // children: [
        //     {
        //         path: 'history',
        //     },
        //     {
        //         path: 'statistics',
        //     },
        //     {
        //         path: '**',
        //         component: NotFound,
        //     },
        // ],
    },
];
