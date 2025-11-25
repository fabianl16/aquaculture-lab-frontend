import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimulationTable } from './simulation-table';

describe('SimulationTable', () => {
  let component: SimulationTable;
  let fixture: ComponentFixture<SimulationTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimulationTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimulationTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
