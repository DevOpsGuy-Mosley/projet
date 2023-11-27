import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureViewAzsolidasComponent } from './product-brochure-view-azsolidas.component';

describe('ProductBrochureViewAzsolidasComponent', () => {
  let component: ProductBrochureViewAzsolidasComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzsolidasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBrochureViewAzsolidasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzsolidasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
