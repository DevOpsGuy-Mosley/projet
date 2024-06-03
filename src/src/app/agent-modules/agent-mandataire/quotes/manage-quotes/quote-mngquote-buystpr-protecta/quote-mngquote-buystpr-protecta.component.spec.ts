import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuystprProtectaComponent } from "./quote-mngquote-buystpr-protecta.component";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { UserService } from "&app/@core/services/user-service";
import { CurrencyPipe } from "@angular/common";
import { MessageService } from "primeng/api";

describe("QuoteMngquoteBuystprProtectaComponent", () => {
  let component: QuoteMngquoteBuystprProtectaComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprProtectaComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuystprProtectaComponent],
      providers: [
        MessageService,
        CurrencyPipe,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprProtectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
