import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureViewAzsolidasPopuponeComponent } from "./product-brochure-view-azsolidas-popupone.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

describe("ProductBrochureViewAzsolidasPopuponeComponent", () => {
  let component: ProductBrochureViewAzsolidasPopuponeComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzsolidasPopuponeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureViewAzsolidasPopuponeComponent],
      providers: [
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      ProductBrochureViewAzsolidasPopuponeComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
