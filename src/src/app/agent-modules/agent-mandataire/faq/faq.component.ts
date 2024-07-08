import { Component, OnInit } from "@angular/core";

import { FaqSectionInfo, FaqTypeInfo } from "../../models/InfoServiceDS";
import { InfoserviceServiceService } from "../../services/infoservice-service.service";

@Component({
  selector: "app-faq",
  templateUrl: "./faq.component.html",
  styleUrls: ["./faq.component.scss"],
})
export class FaqComponent implements OnInit {
  faqTypeInfoList: FaqTypeInfo[];
  faqSectionInfoList: FaqSectionInfo[];

  constructor(private infoservice: InfoserviceServiceService) {}

  async ngOnInit(): Promise<void> {
    const selectedFaqItem = this.infoservice.fn_gGetFaqName();
    if (this.infoservice.fn_gGetFaqItems()) {
      this.faqTypeInfoList = JSON.parse(this.infoservice.fn_gGetFaqItems());

      this.faqTypeInfoList.forEach((x) => {
        if (x.name == selectedFaqItem) {
          this.faqSectionInfoList = x.faqSectionInfoList;
        }
      });
    }
  }
}
