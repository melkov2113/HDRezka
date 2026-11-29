import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
@Component({
  selector: "app-not-found-page",
  standalone: true,
  imports: [RouterLink],
  template: `<section class="not-found">
    <div>404</div>
    <h1>Страница не найдена</h1>
    <p>Возможно, ссылка устарела или адрес введён неверно.</p>
    <a routerLink="/">На главную</a>
  </section>`,
  styleUrl: "not-found-page.components.css",
})
export class NotFoundPageComponent {}
