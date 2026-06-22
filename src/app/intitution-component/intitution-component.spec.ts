import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntitutionComponent } from './intitution-component';

describe('IntitutionComponent', () => {
  let component: IntitutionComponent;
  let fixture: ComponentFixture<IntitutionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntitutionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IntitutionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
