import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MrhSimulationViewsComponent } from "./mrh-simulation-views.component";
import { TranslateModule } from "@ngx-translate/core";
import { By } from "@angular/platform-browser";

describe("MrhSimulationViewsComponent", () => {
  let component: MrhSimulationViewsComponent;
  let fixture: ComponentFixture<MrhSimulationViewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MrhSimulationViewsComponent],
      imports: [TranslateModule.forRoot()],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MrhSimulationViewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("should have texts exaltes", () => {
    it("should effective-date-title render translated title ", () => {
      const labelElement = fixture.debugElement.query(
        By.css("h5[id='effective-date-title']"),
      );
      expect(labelElement.nativeElement.textContent.trim()).toBe("start_date");
    });
    it("should expiration date title render translated title ", () => {
      const labelElement = fixture.debugElement.query(
        By.css("h5[id='expiration-date-title']"),
      );
      expect(labelElement.nativeElement.textContent.trim()).toBe(
        "expiration_date",
      );
    });

    it("should expiration date title render translated title ", () => {
      const labelElement = fixture.debugElement.query(
        By.css("h5[id='total-premium-paid-title']"),
      );
      expect(labelElement.nativeElement.textContent.trim()).toBe(
        "total_premium_paid",
      );
    });
  });
});
