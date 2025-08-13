import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuotePackObsequeViewsComponent } from "./quote-pack-obseque-views.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { PACK_OBSEQUE_OPTIONS } from "&app/@shares/constants/molo-molo";
import { TranslateModule } from "@ngx-translate/core";
import { MatRadioModule } from "@angular/material/radio";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { By } from "@angular/platform-browser";
import { CommonModule } from "@angular/common";

describe("QuotePackObsequeViewsComponent", () => {
  let component: QuotePackObsequeViewsComponent;
  let fixture: ComponentFixture<QuotePackObsequeViewsComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        QuotePackObsequeViewsComponent,
        MatRadioModule,
        CommonModule,
        ReactiveFormsModule,
        TranslateModule.forRoot({}),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(QuotePackObsequeViewsComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);

    component.quotePackObsequeForms = formBuilder.group({
      quoteCalculeForms: formBuilder.group({
        periodicity: ["", Validators.required],
        dateOfBirthInsured: [new Date(), Validators.required],
        dateEffect: [new Date(), Validators.required],
        insuredpersonsNumber: [0, Validators.required],
        dateOfBirthSpouse: [new Date()],
        hasAddSpouse: ["", Validators.required],
      }),
      quoteSaveForms: formBuilder.group({
        formulaOption: [PACK_OBSEQUE_OPTIONS[1], Validators.required],
      }),
    });

    component.options = PACK_OBSEQUE_OPTIONS;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call onOptionSelected and update selectedOption", () => {
    const option = PACK_OBSEQUE_OPTIONS[0];
    component.onOptionSelected(option);
    expect(component.selectedOption).toBe(1);
  });

  it("should update selectedOption when radio button is clicked", () => {
    const radioButtons = fixture.debugElement.queryAll(
      By.css("mat-radio-button"),
    );
    expect(radioButtons.length).toBe(3);

    // Trigger change event on first radio button
    radioButtons[0].triggerEventHandler("change", null);
    fixture.detectChanges();

    expect(component.selectedOption).toBe(1);
  });

  it("should display formatted currency from service", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain("1 000 000 F CFA");
    expect(compiled.textContent).toContain("23 360 F CFA");
  });
});
