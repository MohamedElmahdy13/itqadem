import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartOperationsComponent } from './cart-operations.component';

describe('CartOperationsComponent', () => {
  let component: CartOperationsComponent;
  let fixture: ComponentFixture<CartOperationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CartOperationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CartOperationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
