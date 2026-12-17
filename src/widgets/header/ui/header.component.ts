import { Component, inject, signal } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { FavoritesService } from "../../../features/favorites/model/favorites.service";

@Component({
  selector: "app-header",
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="header-inner">
        <a routerLink="/" class="logo">
          <span class="logo-mark">▶</span> HD<span>REZKA</span>
        </a>
        <nav [class.open]="menuOpen()">
          <a
            routerLink="/"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
            (click)="menuOpen.set(false)"
          >
            Главная
          </a>
          <a
            routerLink="/favorites"
            routerLinkActive="active"
            (click)="menuOpen.set(false)"
          >
            Избранное
            <span class="fav-count">{{ favorites.count() }}</span>
          </a>
        </nav>
        <button
          class="menu-toggle"
          (click)="toggleMenu()"
          aria-label="Открыть меню"
        >
          ☰
        </button>
      </div>
    </header>
  `,
  styleUrl: "header.css",
})
export class HeaderComponent {
  readonly favorites = inject(FavoritesService);
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((isOpen) => !isOpen);
  }
}
