import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoDeclarationComponent } from "./quote-mngquote-buy-auto-declaration.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { SharedTestingModules } from "&app/@shares/modules/shares-testing.modules";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

describe("QuoteMngquoteBuyAutoDeclarationComponent", () => {
  let component: QuoteMngquoteBuyAutoDeclarationComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoDeclarationComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoDeclarationComponent],
      providers: [
        QuoteBuyServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoDeclarationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should createiuy", () => {
    expect(component).toBeTruthy();
  });
});
