import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewAzetudesComponent } from "./product-brochure-view-azetudes.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("ProductBrochureViewAzetudesComponent", () => {
  let component: ProductBrochureViewAzetudesComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzetudesComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewAzetudesComponent],
      providers: [
        BrochureShareServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzetudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
