import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyEtudesTermsComponent } from "./quote-mngquote-buy-etudes-terms.component";
import { MatDialogRef } from "@angular/material/dialog";

describe("QuoteMngquoteBuyEtudesTermsComponent", () => {
  let component: QuoteMngquoteBuyEtudesTermsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyEtudesTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyEtudesTermsComponent],
      imports: [MatDialogRef],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyEtudesTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
