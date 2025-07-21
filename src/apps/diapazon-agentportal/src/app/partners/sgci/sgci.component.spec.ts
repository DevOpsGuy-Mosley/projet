import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SgciComponent } from "./sgci.component";

describe("SgciComponent", () => {
  let component: SgciComponent;
  let fixture: ComponentFixture<SgciComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SgciComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SgciComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
