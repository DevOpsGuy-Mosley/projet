import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgntcrnrPayclctComponent } from "./agntcrnr-payclct.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("AgntcrnrPayclctComponent", () => {
  let component: AgntcrnrPayclctComponent;
  let fixture: ComponentFixture<AgntcrnrPayclctComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgntcrnrPayclctComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgntcrnrPayclctComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
