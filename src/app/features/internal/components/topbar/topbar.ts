import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SplitButtonModule } from 'primeng/splitbutton';
import { ToolbarModule } from 'primeng/toolbar';
import { InputTextModule } from 'primeng/inputtext';
import { MenuItem } from 'primeng/api';
import { RouterLink } from '@angular/router';
import { AppIcon } from 'src/app/features/common/components/app-icon/app-icon';
import { InternalRoutes } from 'src/app/features/internal/internal.routes';

@Component({
    selector: 'topbar',
    imports: [
        ToolbarModule,
        IconFieldModule,
        InputIconModule,
        ButtonModule,
        SplitButtonModule,
        InputTextModule,
        AppIcon,
    ],
    templateUrl: './topbar.html',
    styleUrl: './topbar.css',
})
export class Topbar {
    @Output() uploadFileEvent: EventEmitter<void> = new EventEmitter();
    @Output() sendToMainRouteEvent: EventEmitter<void> = new EventEmitter();
    @Output() searchEvent: EventEmitter<string> = new EventEmitter();

    search(event: any) {
        if (event.target) {
            this.searchEvent.emit(event.target.value);
        }
    }
}
