import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Custommer } from './custommer';

describe('Custommer', () => {
  let component: Custommer;
  let fixture: ComponentFixture<Custommer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Custommer],
    }).compileComponents();

    fixture = TestBed.createComponent(Custommer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
