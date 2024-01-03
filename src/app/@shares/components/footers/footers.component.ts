import { Component, OnInit } from "@angular/core";
import { env } from "src/environments/.env";

@Component({
  selector: "app-footers",
  templateUrl: "./footers.component.html",
  styleUrls: ["./footers.component.scss"],
})
export class FootersComponent implements OnInit {
  year = "";
  version = "";

  ngOnInit(): void {
    this.year = new Date().getFullYear().toString();
    this.version = env.npm_package_version ?? "";
  }
}
