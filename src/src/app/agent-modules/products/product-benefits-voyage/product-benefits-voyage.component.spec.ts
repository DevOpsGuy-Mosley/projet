import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBenefitsVoyageComponent } from './product-benefits-voyage.component';

describe('ProductBenefitsVoyageComponent', () => {
  let component: ProductBenefitsVoyageComponent;
  let fixture: ComponentFixture<ProductBenefitsVoyageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBenefitsVoyageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsVoyageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
