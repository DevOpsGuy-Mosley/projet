import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgntcrnrMngnotifyComponent } from "./agntcrnr-mngnotify.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("AgntcrnrMngnotifyComponent", () => {
  let component: AgntcrnrMngnotifyComponent;
  let fixture: ComponentFixture<AgntcrnrMngnotifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgntcrnrMngnotifyComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgntcrnrMngnotifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
