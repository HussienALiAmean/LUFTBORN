import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericViewModalComponent } from './generic-view-modal.component';

describe('GenericViewModalComponent', () => {
  let component: GenericViewModalComponent;
  let fixture: ComponentFixture<GenericViewModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenericViewModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenericViewModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
