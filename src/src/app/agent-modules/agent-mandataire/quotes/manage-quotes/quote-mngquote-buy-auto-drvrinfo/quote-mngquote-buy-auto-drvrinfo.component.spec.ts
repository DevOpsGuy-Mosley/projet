import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoDrvrinfoComponent } from "./quote-mngquote-buy-auto-drvrinfo.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatRadioModule } from "@angular/material/radio";

describe("QuoteMngquoteBuyAutoDrvrinfoComponent", () => {
  let component: QuoteMngquoteBuyAutoDrvrinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoDrvrinfoComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoDrvrinfoComponent],
      providers: [
        QuoteBuyServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
      ],
      imports: [
        MatDialogModule,
        MatDatepickerModule,
        MatNativeDateModule,
        HttpClientTestingModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        ReactiveFormsModule,
        NoopAnimationsModule,
        MatToolbarModule,
        MatRadioModule,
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoDrvrinfoComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    component.quoteAutoSteperForms = formBuilder.group({
      driverInfoForms: formBuilder.group({
        ddnCategoryyes: ["", Validators.required],
        txtNumberyes: ["", Validators.required],
        txtDateofobtainingyes: ["", Validators.required],
        ddnPlaceofobtainingyes: ["", Validators.required],

        ddnTitle: [""],
        txtLastname: [""],
        txtFirstname: [""],
        txtContact: [""],
        fileNameGreyCard: [""],
        ddnCategoryno: [""],
        txtNumberno: [""],
        txtDateofobtainingno: [""],
        ddnPlaceofobtainingno: [""],
        isUsualdriver: [true],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
