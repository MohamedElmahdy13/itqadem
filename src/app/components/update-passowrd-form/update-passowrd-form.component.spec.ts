import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePassowrdFormComponent } from './update-passowrd-form.component';

describe('UpdatePassowrdFormComponent', () => {
  let component: UpdatePassowrdFormComponent;
  let fixture: ComponentFixture<UpdatePassowrdFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdatePassowrdFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePassowrdFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
