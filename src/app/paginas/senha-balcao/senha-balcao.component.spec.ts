import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SenhaBalcaoComponent } from './senha-balcao.component';

describe('SenhaBalcaoComponent', () => {
  let component: SenhaBalcaoComponent;
  let fixture: ComponentFixture<SenhaBalcaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SenhaBalcaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SenhaBalcaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
