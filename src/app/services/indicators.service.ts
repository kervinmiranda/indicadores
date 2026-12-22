import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import type { HistoricalValues } from '../interfaces/historical-values';
import type { Values } from '../interfaces/values';

@Injectable({
  providedIn: 'root',
})
export class IndicatorsService {
  public readonly values = signal<Values[]>([]);
  public readonly valuesLoading = signal(false);
  public historical: HistoricalValues[] = [];
  private readonly names = [
    'bitcoin',
    'dolar',
    'dolar_intercambio',
    'euro',
    'ipc',
    'imacec',
    'ivp',
    'libra_cobre',
    'tasa_desempleo',
    'tpm',
    'uf',
    'utm',
  ];

  constructor(private readonly http: HttpClient) {}

  getValues(): void {
    const url = environment.idicatorsUrl.endpoint;
    this.valuesLoading.set(true);
    this.http.get<Record<string, Values>>(url).subscribe({
      next: (data) => {
        this.values.set(
          this.names
            .map((name) => data[name])
            .filter((value): value is Values => value !== undefined),
        );
        this.valuesLoading.set(false);
      },
      error: (error: unknown) => {
        console.error('Unable to read indicator data', error);
        this.valuesLoading.set(false);
      },
    });
  }

  getIndicatorHistorical(value: string) {
    const url = `${environment.idicatorsUrl.endpoint}/${value}`;
    return this.http.get<{ nombre: string; serie: HistoricalValues[] }>(url);
  }
}
