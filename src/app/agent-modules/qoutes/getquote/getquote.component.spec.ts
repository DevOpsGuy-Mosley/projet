import { ComponentFixture, TestBed } from "@angular/core/testing";

import { GetquoteComponent } from "./getquote.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("GetquoteComponent", () => {
  let component: GetquoteComponent;
  let fixture: ComponentFixture<GetquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GetquoteComponent],
      providers: [TranslationService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GetquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
