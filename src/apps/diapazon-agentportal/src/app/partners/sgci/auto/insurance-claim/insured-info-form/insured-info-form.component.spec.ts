import { ComponentFixture, TestBed } from "@angular/core/testing";

import { InsuredInfoFormComponent } from "./insured-info-form.component";

describe("InsuredInfoFormComponent", () => {
  let component: InsuredInfoFormComponent;
  let fixture: ComponentFixture<InsuredInfoFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsuredInfoFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InsuredInfoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
