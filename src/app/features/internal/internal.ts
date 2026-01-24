import { Component } from '@angular/core';
import { Topbar } from 'src/app/features/internal/components/topbar/topbar';
@Component({
    selector: 'app-internal',
    imports: [Topbar],
    templateUrl: './internal.html',
    styleUrl: './internal.css',
})
export class Internal {}
