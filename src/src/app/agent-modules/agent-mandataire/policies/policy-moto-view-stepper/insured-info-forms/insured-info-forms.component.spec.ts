import { ComponentFixture, TestBed } from "@angular/core/testing";

import { InsuredInfoFormsComponent } from "./insured-info-forms.component";

describe("InsuredInfoFormsComponent", () => {
  let component: InsuredInfoFormsComponent;
  let fixture: ComponentFixture<InsuredInfoFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InsuredInfoFormsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InsuredInfoFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
