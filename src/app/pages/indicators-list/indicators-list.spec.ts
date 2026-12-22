import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { IndicatorsService } from '../../services/indicators.service';
import { IndicatorsList } from './indicators-list';

describe('IndicatorsList', () => {
  let component: IndicatorsList;
  let fixture: ComponentFixture<IndicatorsList>;
  let valuesRequested: boolean;
  let valuesLoading: ReturnType<typeof signal<boolean>>;

  beforeEach(async () => {
    valuesRequested = false;
    valuesLoading = signal(false);
    await TestBed.configureTestingModule({
      imports: [IndicatorsList],
      providers: [
        {
          provide: IndicatorsService,
          useValue: {
            values: signal([]),
            valuesLoading,
            getValues: () => {
              valuesRequested = true;
              valuesLoading.set(true);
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

  it('should display a loading spinner while requesting indicator values', () => {
    expect(fixture.nativeElement.textContent).toContain(
      'Cargando indicadores...',
    );
    expect(
      fixture.nativeElement.querySelector('.loading-spinner'),
    ).not.toBeNull();
  });

  it('should hide the loading spinner when indicator values finish loading', () => {
    valuesLoading.set(false);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.loading-spinner'),
    ).toBeNull();
  });
});
