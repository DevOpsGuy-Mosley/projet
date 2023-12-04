import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCreatingConditionsDialogComponent } from "./quote-creating-conditions-dialog.component";

describe("QuoteCreatingConditionsDialogComponent", () => {
  let component: QuoteCreatingConditionsDialogComponent;
  let fixture: ComponentFixture<QuoteCreatingConditionsDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteCreatingConditionsDialogComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteCreatingConditionsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
