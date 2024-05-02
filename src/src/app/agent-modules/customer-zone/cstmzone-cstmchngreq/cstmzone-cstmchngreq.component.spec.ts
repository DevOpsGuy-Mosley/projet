import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmchngreqComponent } from "./cstmzone-cstmchngreq.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("CstmzoneCstmchngreqComponent", () => {
  let component: CstmzoneCstmchngreqComponent;
  let fixture: ComponentFixture<CstmzoneCstmchngreqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmchngreqComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmchngreqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
