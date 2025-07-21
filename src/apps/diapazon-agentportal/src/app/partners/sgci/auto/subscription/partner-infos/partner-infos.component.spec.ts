import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PartnerInfosComponent } from "./partner-infos.component";

describe("PartnerInfosComponent", () => {
  let component: PartnerInfosComponent;
  let fixture: ComponentFixture<PartnerInfosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartnerInfosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PartnerInfosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
