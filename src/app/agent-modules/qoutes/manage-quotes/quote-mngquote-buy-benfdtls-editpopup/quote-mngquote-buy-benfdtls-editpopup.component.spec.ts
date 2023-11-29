import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyBenfdtlsEditpopupComponent } from "./quote-mngquote-buy-benfdtls-editpopup.component";

describe("QuoteMngquoteBuyBenfdtlsEditpopupComponent", () => {
  let component: QuoteMngquoteBuyBenfdtlsEditpopupComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyBenfdtlsEditpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyBenfdtlsEditpopupComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyBenfdtlsEditpopupComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
