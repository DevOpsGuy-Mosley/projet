import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import {
  FaqListParam,
  FaqDetailsRep,
  FaqTypeInfo,
} from "../../models/InfoServiceDS";
import { InfoserviceServiceService } from "../../services/infoservice-service.service";
import { PATH_FAQ } from "&app/@core/utils/pathsConfig";
import { TranslationService } from "&app/@core/utils";

@Component({
  selector: "app-faq-name-list",
  templateUrl: "./faq-name-list.component.html",
  styleUrls: ["./faq-name-list.component.scss"],
})
export class FaqNameListComponent implements OnInit {
  faqListParam: FaqListParam = {
    agentCode: 0,
  };
  faqDetailsRep: FaqDetailsRep;
  faqTypeInfoList: FaqTypeInfo[];

  onselect = false;

  constructor(
    private infoservice: InfoserviceServiceService,
    private translationService: TranslationService,
    private router: Router,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.infoservice.GetFaqInfo(this.faqListParam).subscribe(async (data) => {
      this.faqDetailsRep = data;
      if (this.faqDetailsRep.apistatus) {
        this.faqTypeInfoList = this.faqDetailsRep.faqMaster.faqTypeInfoList;

        this.infoservice.fn_gSetFaqItems(
          JSON.stringify(this.faqDetailsRep.faqMaster.faqTypeInfoList),
        );
      }
    });
  }
  btnFaqname(faqName: string) {
    this.infoservice.fn_gSetFaqName(faqName);
    this.router.navigate([PATH_FAQ.FAQDetails]);
  }
}
