import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureViewAzetudesComponent } from './product-brochure-view-azetudes.component';

describe('ProductBrochureViewAzetudesComponent', () => {
  let component: ProductBrochureViewAzetudesComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzetudesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBrochureViewAzetudesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzetudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
