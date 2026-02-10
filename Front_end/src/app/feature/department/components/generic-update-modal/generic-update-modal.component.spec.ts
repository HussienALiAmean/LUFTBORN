import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericUpdateModalComponent } from './generic-update-modal.component';

describe('GenericUpdateModalComponent', () => {
  let component: GenericUpdateModalComponent;
  let fixture: ComponentFixture<GenericUpdateModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenericUpdateModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenericUpdateModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
