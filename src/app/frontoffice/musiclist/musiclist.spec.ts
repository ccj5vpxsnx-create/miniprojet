import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Musiclist } from './musiclist';

describe('Musiclist', () => {
  let component: Musiclist;
  let fixture: ComponentFixture<Musiclist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Musiclist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Musiclist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
