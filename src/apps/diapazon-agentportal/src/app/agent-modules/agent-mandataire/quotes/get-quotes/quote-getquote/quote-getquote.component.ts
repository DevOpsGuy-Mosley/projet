import { PATH_QUOTES } from "&app/@core/utils";
import { Component } from "@angular/core";

@Component({
  selector: "app-quote-getquote",
  templateUrl: "./quote-getquote.component.html",
  styleUrls: ["./quote-getquote.component.scss"],
})
export class QuoteGetquoteComponent {
  pathQuotes = PATH_QUOTES;
}
