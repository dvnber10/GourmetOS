import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetupRestaurant } from './setup-restaurant';

describe('SetupRestaurent', () => {
  let component: SetupRestaurant;
  let fixture: ComponentFixture<SetupRestaurant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetupRestaurant],
    }).compileComponents();

    fixture = TestBed.createComponent(SetupRestaurant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
