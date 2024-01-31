import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PoliciesComponent } from "./policies.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TranslationService } from "&app/@core/utils";

describe("PoliciesComponent", () => {
  let component: PoliciesComponent;
  let fixture: ComponentFixture<PoliciesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PoliciesComponent],
      providers: [TranslationService],
      imports: [...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoliciesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
