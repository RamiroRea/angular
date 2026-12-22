import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlFlujo } from './control-flujo';

describe('ControlFlujo', () => {
  let component: ControlFlujo;
  let fixture: ComponentFixture<ControlFlujo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlFlujo],
    }).compileComponents();

    fixture = TestBed.createComponent(ControlFlujo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
