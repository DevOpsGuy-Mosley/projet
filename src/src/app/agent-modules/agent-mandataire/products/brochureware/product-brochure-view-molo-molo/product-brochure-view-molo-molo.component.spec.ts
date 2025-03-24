import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureViewMoloMoloComponent } from './product-brochure-view-molo-molo.component';

describe('ProductBrochureViewMoloMoloComponent', () => {
  let component: ProductBrochureViewMoloMoloComponent;
  let fixture: ComponentFixture<ProductBrochureViewMoloMoloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductBrochureViewMoloMoloComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProductBrochureViewMoloMoloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
