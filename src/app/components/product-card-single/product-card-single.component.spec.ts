import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductCardSingleComponent } from './product-card-single.component';

describe('ProductCardSingleComponent', () => {
  let component: ProductCardSingleComponent;
  let fixture: ComponentFixture<ProductCardSingleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductCardSingleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCardSingleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
