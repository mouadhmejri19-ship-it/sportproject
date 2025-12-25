import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStudiumComponent } from './add-studium.component';

describe('AddStudiumComponent', () => {
  let component: AddStudiumComponent;
  let fixture: ComponentFixture<AddStudiumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddStudiumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddStudiumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
