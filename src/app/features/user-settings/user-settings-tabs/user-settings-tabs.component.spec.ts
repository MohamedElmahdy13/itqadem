import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSettingsTabsComponent } from './user-settings-tabs.component';

describe('UserSettingsTabsComponent', () => {
  let component: UserSettingsTabsComponent;
  let fixture: ComponentFixture<UserSettingsTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserSettingsTabsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserSettingsTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
