import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThrComponent } from './thr.component';

describe('ThrComponent', () => {
  let component: ThrComponent;
  let fixture: ComponentFixture<ThrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThrComponent]
    });
    fixture = TestBed.createComponent(ThrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
