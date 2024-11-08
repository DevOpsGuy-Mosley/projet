import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteRetraiteStepperComponent } from "./quote-getquote-retraite-stepper.component";
import { CustomerShareService } from "&app/@shares";
import {
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { of } from "rxjs";
import { ToastModule } from "primeng/toast";
import { MatStepperModule } from "@angular/material/stepper";
import { QuoteCustomerStepperComponent } from "../quote-customer-stepper/quote-customer-stepper.component";
import { QuoteGetquoteRetraiteSubscriptionComponent } from "../quote-getquote-retraite-subscription/quote-getquote-retraite-subscription.component";
import { QuoteGetquoteRetraiteViewquoteComponent } from "../quote-getquote-retraite-viewquote/quote-getquote-retraite-viewquote.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatRadioModule } from "@angular/material/radio";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { Router } from "@angular/router";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { MatButtonModule } from "@angular/material/button";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { NO_ERRORS_SCHEMA } from "@angular/compiler";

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
      declarations: [
        QuoteGetquoteRetraiteStepperComponent,
        QuoteCustomerStepperComponent,
        QuoteGetquoteRetraiteSubscriptionComponent,
        QuoteGetquoteRetraiteViewquoteComponent,
        QuoteCreatingConditionsDialogComponent,
      ],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        CurrencyPipe, // Add CurrencyPipe here
        DatePipe, // Also provide DatePipe if needed
        FormBuilder,
        {
          provide: Router,
          useValue: jasmine.createSpyObj("Router", ["navigate"]),
        }, // Mock Router if used
        MessageService, // Your custom services
        DialogService,
        CustomerShareService,
        CustomerServiceService,
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        MatButtonModule,
        NoopAnimationsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatSelectModule,
        MatRadioModule,
        ToastModule,
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatAutocompleteModule,
        MatInputModule,
        MatStepperModule,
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
