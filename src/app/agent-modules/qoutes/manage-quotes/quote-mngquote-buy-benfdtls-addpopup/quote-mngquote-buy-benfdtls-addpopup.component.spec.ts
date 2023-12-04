import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyBenfdtlsAddpopupComponent } from "./quote-mngquote-buy-benfdtls-addpopup.component";

describe("QuoteMngquoteBuyBenfdtlsAddpopupComponent", () => {
  let component: QuoteMngquoteBuyBenfdtlsAddpopupComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyBenfdtlsAddpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyBenfdtlsAddpopupComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyBenfdtlsAddpopupComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
