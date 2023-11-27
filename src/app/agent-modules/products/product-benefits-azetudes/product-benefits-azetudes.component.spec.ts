import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBenefitsAzetudesComponent } from './product-benefits-azetudes.component';

describe('ProductBenefitsAzetudesComponent', () => {
  let component: ProductBenefitsAzetudesComponent;
  let fixture: ComponentFixture<ProductBenefitsAzetudesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBenefitsAzetudesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBenefitsAzetudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
