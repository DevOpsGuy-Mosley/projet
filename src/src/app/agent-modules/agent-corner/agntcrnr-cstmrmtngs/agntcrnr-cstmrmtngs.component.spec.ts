import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgntcrnrCstmrmtngsComponent } from "./agntcrnr-cstmrmtngs.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("AgntcrnrCstmrmtngsComponent", () => {
  let component: AgntcrnrCstmrmtngsComponent;
  let fixture: ComponentFixture<AgntcrnrCstmrmtngsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgntcrnrCstmrmtngsComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgntcrnrCstmrmtngsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
