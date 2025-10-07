import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FouComponent } from './fou.component';

describe('FouComponent', () => {
  let component: FouComponent;
  let fixture: ComponentFixture<FouComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FouComponent]
    });
    fixture = TestBed.createComponent(FouComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
