import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { IndicatorsService } from '../../services/indicators.service';
import { IndicatorsList } from './indicators-list';

describe('IndicatorsList', () => {
  let component: IndicatorsList;
  let fixture: ComponentFixture<IndicatorsList>;
  let valuesRequested: boolean;

  beforeEach(async () => {
    valuesRequested = false;
    await TestBed.configureTestingModule({
      imports: [IndicatorsList],
      providers: [
        {
          provide: IndicatorsService,
          useValue: {
            values: signal([]),
            getValues: () => {
              valuesRequested = true;
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IndicatorsList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should request indicator values on initialization', () => {
    expect(valuesRequested).toBe(true);
  });
});
