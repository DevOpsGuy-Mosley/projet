import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MoloMoloInsuredFormsComponent } from "./molo-molo-insured-forms.component";

describe("MoloMoloInsuredFormsComponent", () => {
  let component: MoloMoloInsuredFormsComponent;
  let fixture: ComponentFixture<MoloMoloInsuredFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoloMoloInsuredFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloInsuredFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
