import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PresentacionComponente } from './presentacion-componente';

describe('PresentacionComponente', () => {
  let component: PresentacionComponente;
  let fixture: ComponentFixture<PresentacionComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PresentacionComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(PresentacionComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
