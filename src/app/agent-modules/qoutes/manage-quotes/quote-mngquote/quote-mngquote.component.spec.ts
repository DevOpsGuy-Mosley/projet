import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteComponent } from "./quote-mngquote.component";
import { CustomMaterialModule } from "&app/custom-material-ui/custom-material-ui.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { HttpClientModule } from "@angular/common/http";
import { ReactiveFormsModule } from "@angular/forms";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { MessageService } from "primeng/api";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { RouterModule } from "@angular/router";
import { ManageQuotesRoutingModule } from "../manage-quotes-routing.module";

describe("QuoteMngquoteComponent", () => {
  let component: QuoteMngquoteComponent;
  let fixture: ComponentFixture<QuoteMngquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteComponent],
      providers: [
        QuoteServiceService,
        MessageService,
        CustomerServiceService,
        QuoteBuyServiceService,
      ],
      imports: [
        CustomMaterialModule,
        ReactiveFormsModule,
        HttpClientModule,
        ThousandsSeparatorModule,
        RouterModule,
        ManageQuotesRoutingModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
