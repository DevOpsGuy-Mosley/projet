import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PackObsequeStepperFormsComponent } from "./pack-obseque-stepper-forms.component";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { MatNativeDateModule, MatOptionModule } from "@angular/material/core";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { TranslateModule } from "@ngx-translate/core";
import { QuotePackObsequeCalculeFormsComponent } from "../quote-pack-obseque-calcule-forms/quote-pack-obseque-calcule-forms.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { DatePipe } from "@angular/common";

describe("PackObsequeStepperFormsComponent", () => {
  let component: PackObsequeStepperFormsComponent;
  let fixture: ComponentFixture<PackObsequeStepperFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        PackObsequeStepperFormsComponent,
        QuotePackObsequeCalculeFormsComponent,
        BrowserAnimationsModule,
        MatStepperModule,
        ReactiveFormsModule,
        MatOptionModule,
        MatSelectModule,
        MatDatepickerModule,
        MatNativeDateModule,
        FormsModule,
        TranslateModule.forRoot({}),
      ],
      providers: [DatePipe, ValidateDateOfBirthService],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(PackObsequeStepperFormsComponent);
    component = fixture.componentInstance;

    component.handleQuotePackObsequeForms();
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
