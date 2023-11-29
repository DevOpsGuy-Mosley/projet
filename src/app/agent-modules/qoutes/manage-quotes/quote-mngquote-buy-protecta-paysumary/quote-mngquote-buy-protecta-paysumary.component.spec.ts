import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaPaysumaryComponent } from "./quote-mngquote-buy-protecta-paysumary.component";

describe("QuoteMngquoteBuyProtectaPaysumaryComponent", () => {
  let component: QuoteMngquoteBuyProtectaPaysumaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaPaysumaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaPaysumaryComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteMngquoteBuyProtectaPaysumaryComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
