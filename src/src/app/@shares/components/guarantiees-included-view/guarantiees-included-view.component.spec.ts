import { ComponentFixture, TestBed } from "@angular/core/testing";

import { GuarantieesIncludedViewComponent } from "./guarantiees-included-view.component";

describe("GuarantieesIncludedViewComponent", () => {
  let component: GuarantieesIncludedViewComponent;
  let fixture: ComponentFixture<GuarantieesIncludedViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GuarantieesIncludedViewComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GuarantieesIncludedViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
