import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Chatbuzino } from './chatbuzino';

describe('Chatbuzino', () => {
  let component: Chatbuzino;
  let fixture: ComponentFixture<Chatbuzino>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chatbuzino],
    }).compileComponents();

    fixture = TestBed.createComponent(Chatbuzino);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
