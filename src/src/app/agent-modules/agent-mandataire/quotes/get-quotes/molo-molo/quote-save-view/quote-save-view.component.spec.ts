import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteSaveViewComponent } from "./quote-save-view.component";

describe("QuoteSaveViewComponent", () => {
  let component: QuoteSaveViewComponent;
  let fixture: ComponentFixture<QuoteSaveViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuoteSaveViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteSaveViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
