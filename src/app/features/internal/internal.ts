import { Component } from '@angular/core';
import { Topbar } from 'src/app/features/internal/components/topbar/topbar';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-internal',
    imports: [Topbar, RouterOutlet],
    templateUrl: './internal.html',
    styleUrl: './internal.css',
})
export class Internal {}
