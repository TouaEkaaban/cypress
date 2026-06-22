import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CousteComponent } from './couste-component';

describe('CousteComponent', () => {
  let component: CousteComponent;
  let fixture: ComponentFixture<CousteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CousteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CousteComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
