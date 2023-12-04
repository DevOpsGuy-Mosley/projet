import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaMedicdtlsComponent } from "./quote-mngquote-buy-protecta-medicdtls.component";

describe("QuoteMngquoteBuyProtectaMedicdtlsComponent", () => {
  let component: QuoteMngquoteBuyProtectaMedicdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaMedicdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaMedicdtlsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyProtectaMedicdtlsComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
