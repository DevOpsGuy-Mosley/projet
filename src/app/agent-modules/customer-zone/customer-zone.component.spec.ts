import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CustomerZoneComponent } from "./customer-zone.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TranslationService } from "&app/@core/utils";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("CustomerZoneComponent", () => {
  let component: CustomerZoneComponent;
  let fixture: ComponentFixture<CustomerZoneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerZoneComponent],
      providers: [TranslationService],
      imports: [HttpClientTestingModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerZoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
