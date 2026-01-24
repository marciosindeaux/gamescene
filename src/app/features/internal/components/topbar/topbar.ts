import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SplitButtonModule } from 'primeng/splitbutton';
import { ToolbarModule } from 'primeng/toolbar';
import { InputTextModule } from 'primeng/inputtext';
import { MenuItem } from 'primeng/api';

@Component({
    selector: 'topbar',
    imports: [
        ToolbarModule,
        IconFieldModule,
        InputIconModule,
        ButtonModule,
        SplitButtonModule,
        InputTextModule,
    ],
    templateUrl: './topbar.html',
    styleUrl: './topbar.css',
})
export class Topbar {}
