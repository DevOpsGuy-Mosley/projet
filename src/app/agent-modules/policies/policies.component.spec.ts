import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PoliciesComponent } from "./policies.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PoliciesComponent", () => {
  let component: PoliciesComponent;
  let fixture: ComponentFixture<PoliciesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PoliciesComponent],
      imports: [...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoliciesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
