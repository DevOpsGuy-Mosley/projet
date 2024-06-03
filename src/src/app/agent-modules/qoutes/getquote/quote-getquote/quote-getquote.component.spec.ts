import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteComponent } from "./quote-getquote.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatLegacyFormFieldModule as MatFormFieldModule } from "@angular/material/legacy-form-field";
import { MatLegacyInputModule as MatInputModule } from "@angular/material/legacy-input";

describe("QuoteGetquoteComponent", () => {
  let component: QuoteGetquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteComponent],
      imports: [
        SharedTestingModules,
        MatFormFieldModule,
        MatInputModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
