import { Component, input } from '@angular/core';

@Component({
    selector: 'app-icon',
    imports: [],
    templateUrl: './app-icon.html',
    styleUrl: './app-icon.scss',
})
export class AppIcon {
    width = input<string | number>(120);
    height = input<string | number>(120);
}
