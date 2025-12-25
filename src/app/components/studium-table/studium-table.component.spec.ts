import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudiumTableComponent } from './studium-table.component';

describe('StudiumTableComponent', () => {
  let component: StudiumTableComponent;
  let fixture: ComponentFixture<StudiumTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudiumTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudiumTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
