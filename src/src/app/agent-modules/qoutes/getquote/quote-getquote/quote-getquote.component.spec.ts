import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteGetquoteComponent } from "&app/agent-modules/agent-mandataire/quotes/get-quotes/quote-getquote/quote-getquote.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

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
