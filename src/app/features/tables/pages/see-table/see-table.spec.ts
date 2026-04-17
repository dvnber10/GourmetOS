import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeeTable } from './see-table';

describe('SeeTable', () => {
  let component: SeeTable;
  let fixture: ComponentFixture<SeeTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeeTable],
    }).compileComponents();

    fixture = TestBed.createComponent(SeeTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
