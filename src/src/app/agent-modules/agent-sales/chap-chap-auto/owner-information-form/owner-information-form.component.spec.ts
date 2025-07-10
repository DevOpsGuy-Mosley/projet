import { ComponentFixture, TestBed } from "@angular/core/testing";

import { OwnerInformationFormComponent } from "./owner-information-form.component";

describe("OwnerInformationFormComponent", () => {
  let component: OwnerInformationFormComponent;
  let fixture: ComponentFixture<OwnerInformationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OwnerInformationFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OwnerInformationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
