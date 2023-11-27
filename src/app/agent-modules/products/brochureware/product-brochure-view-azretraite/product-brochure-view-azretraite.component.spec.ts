import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBrochureViewAzretraiteComponent } from './product-brochure-view-azretraite.component';

describe('ProductBrochureViewAzretraiteComponent', () => {
  let component: ProductBrochureViewAzretraiteComponent;
  let fixture: ComponentFixture<ProductBrochureViewAzretraiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductBrochureViewAzretraiteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureViewAzretraiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
