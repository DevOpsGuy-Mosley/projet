import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaContinfoComponent } from "./quote-mngquote-buy-protecta-continfo.component";

describe("QuoteMngquoteBuyProtectaContinfoComponent", () => {
  let component: QuoteMngquoteBuyProtectaContinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaContinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaContinfoComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyProtectaContinfoComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
