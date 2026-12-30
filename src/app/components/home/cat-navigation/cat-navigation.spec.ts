import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatNavigation } from './cat-navigation';

describe('CatNavigation', () => {
  let component: CatNavigation;
  let fixture: ComponentFixture<CatNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatNavigation],
    }).compileComponents();

    fixture = TestBed.createComponent(CatNavigation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
