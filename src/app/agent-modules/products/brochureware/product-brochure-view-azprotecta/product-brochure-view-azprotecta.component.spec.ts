import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureViewAzprotectaComponent } from './product-brochure-view-azprotecta.component';

describe('ProductBrochureViewAzprotectaComponent', () => {
  let component: ProductBrochureViewAzprotectaComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzprotectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBrochureViewAzprotectaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzprotectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
