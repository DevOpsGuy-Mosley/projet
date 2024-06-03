import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteAutoViewquoteComponent } from "./quote-getquote-auto-viewquote.component";
import { CustomerShareService } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatLegacyDialogModule as MatDialogModule, MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { RouterTestingModule } from "@angular/router/testing";

describe("QuoteGetquoteAutoViewquoteComponent", () => {
  let component: QuoteGetquoteAutoViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoViewquoteComponent>;
  const matDialogSpy = jasmine.createSpyObj("MatDialog", ["open"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteAutoViewquoteComponent],
      providers: [
        NonlifeQuoteCalcAutoService,
        CustomerShareService,
        { provide: MatDialog, useValue: matDialogSpy },
      ],
      imports: [
        MatDialogModule,
        RouterTestingModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
      teardown: { destroyAfterEach: false },
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteAutoViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  // it("should open a dialog", () => {
  //   const fixture = TestBed.createComponent(
  //     QuoteGetquoteAutoViewquoteComponent,
  //   );
  //   const component = fixture.componentInstance;
  //   const dialog = TestBed.inject(MatDialog);

  //   // Call the method that opens the dialog
  //   component.onQuoteCreating();

  //   // Verify that the open method of MatDialog has been called with the correct component and options
  //   expect(dialog.open).toHaveBeenCalledWith(
  //     QuoteCreatingConditionsDialogComponent,
  //     {
  //       // dialog options
  //     },
  //   );
  // });
});
