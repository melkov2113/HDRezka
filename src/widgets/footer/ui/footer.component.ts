import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
@Component({
  selector: "app-footer",
  standalone: true,
  imports: [RouterLink],
  template: `<footer>
    <div class="footer-inner">
      <a routerLink="/" class="brand">HD<span>REZKA</span></a>
      <small>© 2026 HDRezka</small>
    </div>
  </footer>`,
  styles: [
    `
      footer {
        border-top: 1px solid #292e38;
        background: #171a20;
        color: #858c99;
      }
      .footer-inner {
        display: flex;
        flex-direction: column;
        max-width: 1240px;
        margin: auto;
        padding: 28px 24px;
        text-align: center;
      }
      .brand {
        font-weight: 900;
        color: #fff;
        text-decoration: none;
      }
      .brand span {
        color: #e8b13e;
      }
      small {
        font-size: 11px;
      }
    `,
  ],
})
export class FooterComponent {}
