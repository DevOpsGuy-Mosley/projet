import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmgendocComponent } from "./cstmzone-cstmgendoc.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("CstmzoneCstmgendocComponent", () => {
  let component: CstmzoneCstmgendocComponent;
  let fixture: ComponentFixture<CstmzoneCstmgendocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmgendocComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmgendocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
