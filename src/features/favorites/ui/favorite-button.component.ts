import { Component, Input, inject } from "@angular/core";
import { FavoritesService } from "../model/favorites.service";

@Component({
  selector: "app-favorite-button",
  standalone: true,
  template: `<button
    class="favorite-button"
    type="button"
    (click)="toggle($event)"
    [attr.aria-label]="
      isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'
    "
    [class.active]="isFavorite"
  >
    {{ isFavorite ? "♥" : "♡" }}
  </button>`,
  styles: [
    `
      .favorite-button {
        width: 38px;
        height: 38px;
        border: 1px solid #454952;
        border-radius: 50%;
        background: #171a20;
        color: #fff;
        font-size: 22px;
        cursor: pointer;
        transition: 0.2s;
      }
      .favorite-button:hover,
      .favorite-button.active {
        color: #ff4d5a;
        border-color: #ff4d5a;
      }
      .favorite-button.active {
        background: #302027;
      }
    `,
  ],
})
export class FavoriteButtonComponent {
  @Input({ required: true }) movieId!: number;
  private favorites = inject(FavoritesService);
  get isFavorite(): boolean {
    return this.favorites.isFavorite(this.movieId);
  }
  toggle(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.favorites.toggle(this.movieId);
  }
}
