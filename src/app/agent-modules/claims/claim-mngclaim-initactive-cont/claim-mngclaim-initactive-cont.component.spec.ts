import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactiveContComponent } from "./claim-mngclaim-initactive-cont.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ClaimMngclaimInitactiveContComponent", () => {
  let component: ClaimMngclaimInitactiveContComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveContComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimInitactiveContComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimInitactiveContComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
