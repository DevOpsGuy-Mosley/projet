import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-sgci",
  standalone: true,
  imports: [RouterModule],
  template: ` <router-outlet></router-outlet> `,
  styleUrl: "./sgci.component.scss",
})
export class SgciComponent {}
