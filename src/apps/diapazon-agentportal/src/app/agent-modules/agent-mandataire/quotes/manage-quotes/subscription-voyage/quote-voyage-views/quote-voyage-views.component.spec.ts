import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteVoyageViewsComponent } from "./quote-voyage-views.component";

describe("QuoteVoyageViewsComponent", () => {
  let component: QuoteVoyageViewsComponent;
  let fixture: ComponentFixture<QuoteVoyageViewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuoteVoyageViewsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteVoyageViewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
