import { ComponentFixture, TestBed } from "@angular/core/testing";

import { FaqNameListComponent } from "./faq-name-list.component";

describe("FaqNameListComponent", () => {
  let component: FaqNameListComponent;
  let fixture: ComponentFixture<FaqNameListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FaqNameListComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FaqNameListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
