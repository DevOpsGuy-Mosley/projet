import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteRetraiteStepperComponent } from "./quote-getquote-retraite-stepper.component";
import { CustomerShareService } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import {
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { RouterTestingModule } from "@angular/router/testing";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { DatePipe } from "@angular/common";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { of } from "rxjs";

describe("QuoteGetquoteRetraiteStepperComponent", () => {
  let component: QuoteGetquoteRetraiteStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteStepperComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    const mockDialogRef = {
      afterClosed: jasmine.createSpy("afterClosed").and.returnValue(of(true)), // Mock afterClosed to return an observable
    };
    dialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);
    dialogSpy.open.and.returnValue(
      mockDialogRef as unknown as MatDialogRef<any>,
    );
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteRetraiteStepperComponent],
      providers: [
        MessageService,
        CustomerShareService,
        DatePipe,
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        { provide: MatDialog, useValue: dialogSpy },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        FormsModule,
        ReactiveFormsModule,
        RouterTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      teardown: { destroyAfterEach: false },
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteRetraiteStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  // it("should call afterClosed when dialog is closed", () => {
  //   const fixture = TestBed.createComponent(
  //     QuoteGetquoteRetraiteStepperComponent,
  //   );
  //   const component = fixture.componentInstance;

  //   // Call the method that opens the dialog
  //   component.onSelecteSubscriber();

  //   // Expect that afterClosed was called
  //   expect(dialogSpy.open).toHaveBeenCalled();
  //   expect(dialogSpy.open().afterClosed).toHaveBeenCalled();
  // });
});
