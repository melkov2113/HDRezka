import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { MovieService } from "../../../entities/movie/api/movie.service";
import { CatalogComponent } from "../../../features/catalog/ui/catalog.component";

@Component({
  selector: "app-home-page",
  standalone: true,
  imports: [RouterLink, CatalogComponent],
  template: `
    <section class="hero">
      <div class="hero-backdrop"></div>
      <div class="hero-content">
        <span class="hero-label">ВЫБОР РЕДАКЦИИ</span>
        <h1>Истории, которые<br /><em>остаются с тобой</em></h1>
        <p>
          Открывай новые миры, возвращайся к любимым фильмам и выбирай, что
          посмотреть сегодня.
        </p>
        <a class="hero-button" routerLink="/movie/1"
          >Смотреть подборку <span>→</span></a
        >
      </div>
      <div class="hero-caption">INTERSTELLAR · 2014</div>
    </section>
    <app-catalog />
  `,
  styleUrl: "home-page.components.css",
})
export class HomePageComponent {}
