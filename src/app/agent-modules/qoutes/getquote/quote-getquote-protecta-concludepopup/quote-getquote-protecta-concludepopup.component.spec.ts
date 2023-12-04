import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaConcludepopupComponent } from "./quote-getquote-protecta-concludepopup.component";

describe("QuoteGetquoteProtectaConcludepopupComponent", () => {
  let component: QuoteGetquoteProtectaConcludepopupComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaConcludepopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteProtectaConcludepopupComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      QuoteGetquoteProtectaConcludepopupComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
