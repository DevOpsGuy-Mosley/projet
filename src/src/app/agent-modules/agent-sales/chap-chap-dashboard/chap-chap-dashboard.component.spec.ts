import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ChapChapDashboardComponent } from "./chap-chap-dashboard.component";

describe("ChapChapDashboardComponent", () => {
  let component: ChapChapDashboardComponent;
  let fixture: ComponentFixture<ChapChapDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapChapDashboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapChapDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
