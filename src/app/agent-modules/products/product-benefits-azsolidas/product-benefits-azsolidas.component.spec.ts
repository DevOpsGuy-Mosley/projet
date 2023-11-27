import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBenefitsAzsolidasComponent } from './product-benefits-azsolidas.component';

describe('ProductBenefitsAzsolidasComponent', () => {
  let component: ProductBenefitsAzsolidasComponent;
  let fixture: ComponentFixture<ProductBenefitsAzsolidasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBenefitsAzsolidasComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzsolidasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
