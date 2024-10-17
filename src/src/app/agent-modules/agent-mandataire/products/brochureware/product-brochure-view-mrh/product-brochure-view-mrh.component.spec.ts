import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureViewMrhComponent } from './product-brochure-view-mrh.component';

describe('ProductBrochureViewMrhComponent', () => {
  let component: ProductBrochureViewMrhComponent;
  let fixture: ComponentFixture<ProductBrochureViewMrhComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBrochureViewMrhComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewMrhComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
