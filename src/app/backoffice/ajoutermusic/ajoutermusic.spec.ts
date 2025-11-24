import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ajoutermusic } from './ajoutermusic';

describe('Ajoutermusic', () => {
  let component: Ajoutermusic;
  let fixture: ComponentFixture<Ajoutermusic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ajoutermusic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ajoutermusic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
