import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PackObsequeComponent } from "./pack-obseque.component";
import { MatStepperModule } from "@angular/material/stepper";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NO_ERRORS_SCHEMA } from "@angular/compiler";
import { TranslateModule } from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { QuotePackObsequeCalculeFormsComponent } from "./quote-pack-obseque-calcule-forms/quote-pack-obseque-calcule-forms.component";
import { MatOptionModule } from "@angular/material/core";
import { MatSelectModule } from "@angular/material/select";

describe("PackObsequeComponent", () => {
  let component: PackObsequeComponent;
  let fixture: ComponentFixture<PackObsequeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackObsequeComponent],
      imports: [
        QuotePackObsequeCalculeFormsComponent,
        BrowserAnimationsModule,
        MatStepperModule,
        ReactiveFormsModule,
        MatOptionModule,
        MatSelectModule,
        FormsModule,
        TranslateModule.forRoot({}),
      ],
      providers: [FormBuilder],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(PackObsequeComponent);
    component = fixture.componentInstance;

    component.handleQuotePackObsequeForms();

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
