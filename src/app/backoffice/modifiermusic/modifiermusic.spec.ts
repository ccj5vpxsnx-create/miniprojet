import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Modifiermusic } from './modifiermusic';

describe('Modifiermusic', () => {
  let component: Modifiermusic;
  let fixture: ComponentFixture<Modifiermusic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Modifiermusic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Modifiermusic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
