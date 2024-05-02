import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PunctualpaySearchComponent } from "./punctualpay-search.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { ProductdetailsServiceService } from "&app/agent-modules/services/productdetails-service.service";
import { PunctualpayServiceService } from "&app/agent-modules/services/punctualpay-service.service";

describe("PunctualpaySearchComponent", () => {
  let component: PunctualpaySearchComponent;
  let fixture: ComponentFixture<PunctualpaySearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PunctualpaySearchComponent],
      providers: [
        PunctualpayServiceService,
        UserService,
        ProductdetailsServiceService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctualpaySearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
