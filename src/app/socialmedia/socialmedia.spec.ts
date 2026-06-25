import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Socialmedia } from './socialmedia';

describe('Socialmedia', () => {
  let component: Socialmedia;
  let fixture: ComponentFixture<Socialmedia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Socialmedia],
    }).compileComponents();

    fixture = TestBed.createComponent(Socialmedia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
