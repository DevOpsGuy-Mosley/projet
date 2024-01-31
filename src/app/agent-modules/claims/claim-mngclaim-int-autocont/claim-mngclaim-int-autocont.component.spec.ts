import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntAutocontComponent } from "./claim-mngclaim-int-autocont.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ClaimMngclaimIntAutocontComponent", () => {
  let component: ClaimMngclaimIntAutocontComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutocontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntAutocontComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntAutocontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
