import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureShareComponent } from "./product-brochure-share.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MessageService } from "primeng/api";

describe("ProductBrochureShareComponent", () => {
  let component: ProductBrochureShareComponent;
  let fixture: ComponentFixture<ProductBrochureShareComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureShareComponent],
      providers: [
        BrochureShareServiceService,
        MessageService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureShareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
