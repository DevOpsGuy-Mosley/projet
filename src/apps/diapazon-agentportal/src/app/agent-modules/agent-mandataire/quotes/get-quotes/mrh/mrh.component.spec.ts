import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MrhComponent } from "./mrh.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { By } from "@angular/platform-browser";
import { MrhSimulationFormsComponent } from "./mrh-simulation-forms/mrh-simulation-forms.component";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MrhSimulationViewsComponent } from "./mrh-simulation-views/mrh-simulation-views.component";

describe("MrhComponent", () => {
  let component: MrhComponent;
  let fixture: ComponentFixture<MrhComponent>;
  let formBuilder: FormBuilder;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        MrhComponent,
        MrhSimulationFormsComponent,
        MrhSimulationViewsComponent,
      ],
      imports: [
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatFormFieldModule,
        MatInputModule,
        MatStepperModule,
        MatSelectModule,
        TranslateModule.forRoot(),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MrhComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    translateService = TestBed.inject(TranslateService);
    component.mrhForms = formBuilder.group({
      mrhSimulationForms: formBuilder.group({
        contractDuretion: ["", Validators.required],
        insuredQuality: ["", Validators.required],
        roomDescription: ["", Validators.required],
        floorNo: [""],
        partsNo: ["", Validators.required],
        monthlyRentOrValue: ["", Validators.required],
        totalContent: ["", Validators.required],
        allITRisks: ["", Validators.required],
        effectiveDate: ["", Validators.required],
        hasSwimming: [""],
      }),
    });

    translateService.setTranslation("fr", {
      Sub_modl: "Simulation/Cotation",
    });

    // Use the default language
    translateService.use("fr");

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should render the form and stepper", () => {
    const form = fixture.debugElement.query(By.css("#mrh-form")).nativeElement;
    expect(form).toBeTruthy();

    const stepper = fixture.debugElement.query(
      By.css("#horizontal-stepper"),
    ).nativeElement;
    expect(stepper).toBeTruthy();
  });
});
