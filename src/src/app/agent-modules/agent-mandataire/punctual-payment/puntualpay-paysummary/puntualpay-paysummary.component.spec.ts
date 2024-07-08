import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PuntualpayPaysummaryComponent } from "./puntualpay-paysummary.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PuntualpayPaysummaryComponent", () => {
  let component: PuntualpayPaysummaryComponent;
  let fixture: ComponentFixture<PuntualpayPaysummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PuntualpayPaysummaryComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PuntualpayPaysummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
