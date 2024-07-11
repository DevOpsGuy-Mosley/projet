import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ChapChapContractsComponent } from "./chap-chap-contracts.component";

describe("ChapChapContractsComponent", () => {
  let component: ChapChapContractsComponent;
  let fixture: ComponentFixture<ChapChapContractsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChapChapContractsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChapChapContractsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
