import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCreatingConditionsDialogComponent } from "./quote-creating-conditions-dialog.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/get-quotes/quote-creating-conditions-dialog/quote-creating-conditions-dialog.component.spec.ts
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from "@ngx-translate/core";
=======
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/getquote/quote-creating-conditions-dialog/quote-creating-conditions-dialog.component.spec.ts

describe("QuoteCreatingConditionsDialogComponent", () => {
  let component: QuoteCreatingConditionsDialogComponent;
  let fixture: ComponentFixture<QuoteCreatingConditionsDialogComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteCreatingConditionsDialogComponent],
      providers: [
        LeadsserviceService,
        UserService,
        CustomerServiceService,
        CustomerShareService,
        TranslateService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        SharedTestingModules,
        TranslateModule.forChild(),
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
    fixture = TestBed.createComponent(QuoteCreatingConditionsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
