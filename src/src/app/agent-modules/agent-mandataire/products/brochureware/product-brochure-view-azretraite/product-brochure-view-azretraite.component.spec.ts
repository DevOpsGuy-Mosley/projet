import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewAzretraiteComponent } from "./product-brochure-view-azretraite.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { BrochureShareServiceService } from "&app/agent-modules/services/brochure-share-service.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

describe("ProductBrochureViewAzretraiteComponent", () => {
  let component: ProductBrochureViewAzretraiteComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzretraiteComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewAzretraiteComponent],
      providers: [
        BrochureShareServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzretraiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
