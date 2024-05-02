import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyApaPrsnlinfoComponent } from "./quote-mngquote-buy-apa-prsnlinfo.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { DatePipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatDialogModule } from "@angular/material/dialog";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("QuoteMngquoteBuyApaPrsnlinfoComponent", () => {
  let component: QuoteMngquoteBuyApaPrsnlinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaPrsnlinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyApaPrsnlinfoComponent],
      providers: [DatePipe],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaPrsnlinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
