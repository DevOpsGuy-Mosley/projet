import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ContractInfoFormComponent } from "./contract-info-form.component";

describe("ContractInfoFormComponent", () => {
  let component: ContractInfoFormComponent;
  let fixture: ComponentFixture<ContractInfoFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContractInfoFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContractInfoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
