import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalCuponsComponent } from './modal-cupons.component';

describe('ModalCuponsComponent', () => {
  let component: ModalCuponsComponent;
  let fixture: ComponentFixture<ModalCuponsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalCuponsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalCuponsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
