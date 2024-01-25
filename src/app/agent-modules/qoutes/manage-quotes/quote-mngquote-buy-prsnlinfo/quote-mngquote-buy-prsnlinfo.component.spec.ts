import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyPrsnlinfoComponent } from "./quote-mngquote-buy-prsnlinfo.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";

describe("QuoteMngquoteBuyPrsnlinfoComponent", () => {
  let component: QuoteMngquoteBuyPrsnlinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyPrsnlinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyPrsnlinfoComponent],
      providers: [QuoteBuyServiceService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyPrsnlinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
