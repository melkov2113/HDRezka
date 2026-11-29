import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { HeaderComponent } from "../widgets/header/ui/header.component";
import { FooterComponent } from "../widgets/footer/ui/footer.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <app-header />
    <main class="page-shell"><router-outlet /></main>
    <app-footer />
  `,
})
export class AppComponent {}
