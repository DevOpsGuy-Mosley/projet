import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SommaryMotoViewComponent } from "./sommary-moto-view.component";

describe("SommaryMotoViewComponent", () => {
  let component: SommaryMotoViewComponent;
  let fixture: ComponentFixture<SommaryMotoViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SommaryMotoViewComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SommaryMotoViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
