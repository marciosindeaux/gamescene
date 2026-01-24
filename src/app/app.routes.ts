import { Routes } from '@angular/router';
import { InternalRoutes } from './features/internal/internal.routes';
import { ExternalRoutes } from './features/external/external.routes';

export const routes: Routes = [...InternalRoutes, ...ExternalRoutes];
