import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgntcrnrConectreqComponent } from "./agntcrnr-conectreq.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TableModule } from "primeng/table";
import { SharedTestingModules } from "&app/@shares";

describe("AgntcrnrConectreqComponent", () => {
  let component: AgntcrnrConectreqComponent;
  let fixture: ComponentFixture<AgntcrnrConectreqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgntcrnrConectreqComponent],
      imports: [SharedTestingModules, TableModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgntcrnrConectreqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
