import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ManageQuotesComponent } from "./manage-quotes.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ManageQuotesComponent", () => {
  let component: ManageQuotesComponent;
  let fixture: ComponentFixture<ManageQuotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManageQuotesComponent],
      providers: [TranslationService],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageQuotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
