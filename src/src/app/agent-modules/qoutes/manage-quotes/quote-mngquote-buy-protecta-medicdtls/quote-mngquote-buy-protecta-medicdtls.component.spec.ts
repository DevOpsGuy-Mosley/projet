import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaMedicdtlsComponent } from "./quote-mngquote-buy-protecta-medicdtls.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatDialogModule } from "@angular/material/dialog";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("QuoteMngquoteBuyProtectaMedicdtlsComponent", () => {
  let component: QuoteMngquoteBuyProtectaMedicdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaMedicdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaMedicdtlsComponent],
      providers: [QuoteBuyServiceService],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyProtectaMedicdtlsComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
