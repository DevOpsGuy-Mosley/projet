import { ComponentFixture, TestBed } from "@angular/core/testing";

import { EditLeadToCustomerComponent } from "./edit-lead-to-customer.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MAT_DATE_FORMATS, DateAdapter } from "@angular/material/core";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { MatSelectModule } from "@angular/material/select";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

describe("EditLeadToCustomerComponent", () => {
  let component: EditLeadToCustomerComponent;
  let fixture: ComponentFixture<EditLeadToCustomerComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditLeadToCustomerComponent],
      providers: [
        DatePipe,
        ValidateDateOfBirthService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MatSelectModule,
        BrowserAnimationsModule,
        FormsModule,
        MatDatepickerModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditLeadToCustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
