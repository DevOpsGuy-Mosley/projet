import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntAutopsnlComponent } from "./claim-mngclaim-int-autopsnl.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { DatePipe } from "@angular/common";

describe("ClaimMngclaimIntAutopsnlComponent", () => {
  let component: ClaimMngclaimIntAutopsnlComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutopsnlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntAutopsnlComponent],
      providers: [DatePipe],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntAutopsnlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
