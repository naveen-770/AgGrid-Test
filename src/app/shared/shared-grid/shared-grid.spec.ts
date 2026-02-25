import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedGrid } from './shared-grid';

describe('SharedGrid', () => {
  let component: SharedGrid;
  let fixture: ComponentFixture<SharedGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedGrid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
