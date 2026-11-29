import { Routes } from "@angular/router";
import { HomePageComponent } from "../pages/home/ui/home-page.component";
import { MoviePageComponent } from "../pages/movie/ui/movie-page.component";
import { FavoritesPageComponent } from "../pages/favorites/ui/favorites-page.component";
import { NotFoundPageComponent } from "../pages/not-found/ui/not-found-page.component";

export const routes: Routes = [
  {
    path: "",
    component: HomePageComponent,
    title: "HDRezka — главная",
  },
  {
    path: "movie/:id",
    component: MoviePageComponent,
  },
  {
    path: "favorites",
    component: FavoritesPageComponent,
    title: "Избранное — HDRezka",
  },
  {
    path: "**",
    component: NotFoundPageComponent,
    title: "Страница не найдена",
  },
];
