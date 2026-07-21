import { Component, input } from '@angular/core';

import type {
    HeaderAction,
    HeaderNavigationItem
} from './header.types';

@Component({
    selector: 'mp-header',
    standalone: true,
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss'
})
export class HeaderComponent {
    readonly logo = input<string>();
    readonly title = input<string>();
    readonly navigation = input<HeaderNavigationItem[]>([]);
    readonly action = input<HeaderAction>();
}