import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBenefitsApaComponent } from './product-benefits-apa.component';

describe('ProductBenefitsApaComponent', () => {
  let component: ProductBenefitsApaComponent;
  let fixture: ComponentFixture<ProductBenefitsApaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBenefitsApaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsApaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
