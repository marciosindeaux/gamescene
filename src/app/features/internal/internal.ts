import { Component, EventEmitter, OnInit } from '@angular/core';
import { Topbar } from 'src/app/features/internal/components/topbar/topbar';
import { RouterOutlet, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { InternalRoutes } from './internal.routes';

@Component({
    selector: 'app-internal',
    imports: [Topbar, RouterOutlet, CardModule],
    templateUrl: './internal.html',
    styleUrl: './internal.css',
})
export class Internal implements OnInit {
    componentTitle: string = '';

    constructor(public activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.setComponentTitle();
    }

    onActivate(): void {
        this.setComponentTitle();
    }

    setComponentTitle() {
        this.componentTitle = this.activatedRoute.firstChild?.snapshot.routeConfig?.title as string;
    }
}
