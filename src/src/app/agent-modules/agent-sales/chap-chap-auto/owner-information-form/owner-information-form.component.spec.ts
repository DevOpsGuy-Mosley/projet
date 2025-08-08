import { ComponentFixture, TestBed } from "@angular/core/testing";

import { OwnerInformationFormComponent } from "./owner-information-form.component";
import { ThousandsSeparatorModule } from "&app/@core/directives";
import { ReactiveFormsModule } from "@angular/forms";
import { MatChipsModule } from "@angular/material/chips";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { VehicleSpecificationsComponent } from "../vehicle-specifications-forms/vehicle-specifications-forms.component";

describe("OwnerInformationFormComponent", () => {
  let component: OwnerInformationFormComponent;
  let fixture: ComponentFixture<OwnerInformationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        OwnerInformationFormComponent,
        VehicleSpecificationsComponent,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatFormFieldModule,
        MatInputModule,
        MatToolbarModule,
        MatIconModule,
        MatRadioModule,
        MatChipsModule,
        MatStepperModule,
        MatDatepickerModule,
        MatNativeDateModule,
        ThousandsSeparatorModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(OwnerInformationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
