import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBenefitsAzautoComponent } from './product-benefits-azauto.component';

describe('ProductBenefitsAzautoComponent', () => {
  let component: ProductBenefitsAzautoComponent;
  let fixture: ComponentFixture<ProductBenefitsAzautoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBenefitsAzautoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzautoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
