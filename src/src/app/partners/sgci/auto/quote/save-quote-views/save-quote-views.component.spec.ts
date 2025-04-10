import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SaveQuoteViewsComponent } from "./save-quote-views.component";

describe("SaveQuoteViewsComponent", () => {
  let component: SaveQuoteViewsComponent;
  let fixture: ComponentFixture<SaveQuoteViewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaveQuoteViewsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SaveQuoteViewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
