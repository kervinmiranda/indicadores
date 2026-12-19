import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import type { HistoricalValues } from '../../interfaces/historical-values';
import { IndicatorsService } from '../../services/indicators.service';
import { IndicatorsHistorical } from './indicators-historical';

describe('IndicatorsHistorical', () => {
  let component: IndicatorsHistorical;
  let fixture: ComponentFixture<IndicatorsHistorical>;
  let historicalResponse: Subject<{
    nombre: string;
    serie: HistoricalValues[];
  }>;

  beforeEach(async () => {
    historicalResponse = new Subject();
    await TestBed.configureTestingModule({
      imports: [IndicatorsHistorical],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'uf',
              },
            },
          },
        },
        {
          provide: IndicatorsService,
          useValue: {
            getIndicatorHistorical: () => historicalResponse.asObservable(),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IndicatorsHistorical);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should prepare historical values in chronological order', () => {
    historicalResponse.next({
      nombre: 'Unidad de fomento',
      serie: [
        { fecha: '2026-12-17T03:00:00.000Z', valor: 124 },
        { fecha: '2026-12-16T03:00:00.000Z', valor: 123 },
      ],
    });

    expect(component.indicatorName()).toBe('Unidad de fomento');
    expect(component.lineChartData().datasets[0].data).toEqual([123, 124]);
    expect(component.hasData()).toBe(true);
    expect(component.loading()).toBe(false);
  });
});
