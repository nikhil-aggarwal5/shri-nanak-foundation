import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-header',
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss'
})
export class HeaderComponent {
  private readonly toggler = viewChild<ElementRef<HTMLButtonElement>>('toggler');

  /**
   * The router changes the page without a reload, so the mobile menu stays open after a
   * link is tapped. Close it through the toggler so Bootstrap keeps its own state in sync.
   * On desktop the toggler is collapsed, so this does nothing.
   */
  closeMenu(): void {
    const toggler = this.toggler()?.nativeElement;
    if (toggler?.getAttribute('aria-expanded') === 'true') {
      toggler.click();
    }
  }
}
