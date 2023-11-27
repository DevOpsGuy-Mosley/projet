import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureViewAzapaComponent } from './product-brochure-view-azapa.component';

describe('ProductBrochureViewAzapaComponent', () => {
  let component: ProductBrochureViewAzapaComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzapaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBrochureViewAzapaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzapaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
