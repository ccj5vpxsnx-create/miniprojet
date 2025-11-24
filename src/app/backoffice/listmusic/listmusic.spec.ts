import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listmusic } from './listmusic';

describe('Listmusic', () => {
  let component: Listmusic;
  let fixture: ComponentFixture<Listmusic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listmusic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Listmusic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
