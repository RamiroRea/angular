import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExampleNormal } from './example-normal';

describe('ExampleNormal', () => {
  let component: ExampleNormal;
  let fixture: ComponentFixture<ExampleNormal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExampleNormal],
    }).compileComponents();

    fixture = TestBed.createComponent(ExampleNormal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
