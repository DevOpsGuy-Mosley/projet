import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteViewProtectaComponent } from "./quote-mngquote-view-protecta.component";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";

describe("QuoteMngquoteViewProtectaComponent", () => {
  let component: QuoteMngquoteViewProtectaComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewProtectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteViewProtectaComponent],
      providers: [QuoteServiceService, CurrencyPipe],
      imports: [ReactiveFormsModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewProtectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
