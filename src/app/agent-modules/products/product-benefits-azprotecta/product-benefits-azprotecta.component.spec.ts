import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBenefitsAzprotectaComponent } from './product-benefits-azprotecta.component';

describe('ProductBenefitsAzprotectaComponent', () => {
  let component: ProductBenefitsAzprotectaComponent;
  let fixture: ComponentFixture<ProductBenefitsAzprotectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBenefitsAzprotectaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzprotectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
