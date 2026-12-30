import { Component } from '@angular/core';
import { ReelPopupComponent } from './reel-popup/reel-popup.component';

@Component({
    selector: 'app-home',
    imports: [ReelPopupComponent],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent {

}
