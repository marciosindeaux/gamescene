import { Routes } from '@angular/router';
import { Internal } from './internal';
import NotFound from 'src/app/features/common/pages/notfound/notfound';
import { Noneinfo } from './pages/noneinfo/noneinfo';

export const InternalRoutes: Routes = [
    {
        path: 'internal-area',
        component: Internal,
        title: 'Internal Area',
        children: [
            {
                path: '',
                component: Noneinfo,
                title: 'No info here now',
            },
            // {
            //     path: 'history',
            // },
            // {
            //     path: 'statistics',
            // },
            {
                path: '**',
                component: NotFound,
                title: 'What are you looking for?',
            },
        ],
    },
];
