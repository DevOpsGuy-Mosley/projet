import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureViewAzautoComponent } from './product-brochure-view-azauto.component';

describe('ProductBrochureViewAzautoComponent', () => {
  let component: ProductBrochureViewAzautoComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzautoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBrochureViewAzautoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzautoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
