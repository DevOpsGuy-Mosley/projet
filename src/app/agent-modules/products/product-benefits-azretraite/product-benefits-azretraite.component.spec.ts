import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBenefitsAzretraiteComponent } from './product-benefits-azretraite.component';

describe('ProductBenefitsAzretraiteComponent', () => {
  let component: ProductBenefitsAzretraiteComponent;
  let fixture: ComponentFixture<ProductBenefitsAzretraiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBenefitsAzretraiteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzretraiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
