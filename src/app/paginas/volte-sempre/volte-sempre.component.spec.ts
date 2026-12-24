import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VolteSempreComponent } from './volte-sempre.component';

describe('VolteSempreComponent', () => {
  let component: VolteSempreComponent;
  let fixture: ComponentFixture<VolteSempreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VolteSempreComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VolteSempreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
