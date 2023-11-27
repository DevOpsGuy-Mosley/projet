import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-auto-ownerinfo",
  templateUrl: "./quote-mngquote-buy-auto-ownerinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-ownerinfo.component.scss"]
})
export class QuoteMngquoteBuyAutoOwnerinfoComponent implements OnInit {
  hideRequired: boolean = true;

  @Input() quoteAutoSteperForms: FormGroup;

  constructor(private quoteBuyService: QuoteBuyServiceService) {}

  ngOnInit() {}
}
