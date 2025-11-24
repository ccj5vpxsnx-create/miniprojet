import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MusicSelected } from './musicselected';

describe('Musicselected', () => {
  let component: MusicSelected;
  let fixture: ComponentFixture<MusicSelected>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MusicSelected]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MusicSelected);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
