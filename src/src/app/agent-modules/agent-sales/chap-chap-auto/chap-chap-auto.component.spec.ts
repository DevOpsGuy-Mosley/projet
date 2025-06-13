import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ChapChapAutoComponent } from "./chap-chap-auto.component";

describe("ChapChapAutoComponent", () => {
  let component: ChapChapAutoComponent;
  let fixture: ComponentFixture<ChapChapAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapChapAutoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapChapAutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
