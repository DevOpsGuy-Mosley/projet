import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureShareComponent } from './product-brochure-share.component';

describe('ProductBrochureShareComponent', () => {
  let component: ProductBrochureShareComponent;
  let fixture: ComponentFixture<ProductBrochureShareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBrochureShareComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureShareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
