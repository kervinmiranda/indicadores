import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { IndicatorsService } from '../../services/indicators.service';

@Component({
  imports: [BaseChartDirective, RouterLink],
  selector: 'app-indicators-historical',
  styleUrl: './indicators-historical.scss',
  templateUrl: './indicators-historical.html',
})
export class IndicatorsHistorical implements OnInit {
  readonly indicatorName = signal('');
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly hasData = signal(false);
  readonly lineChartData = signal<ChartData<'line'>>({
    labels: [],
    datasets: [],
  });
  readonly lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: {
          font: {
            size: 18,
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          autoSkip: true,
          maxTicksLimit: 15,
        },
        grid: {
          color: 'rgba(171, 171, 171, 1)',
          lineWidth: 1,
        },
      },
      y: {
        grid: {
          color: 'rgba(171, 171, 171, 1)',
          lineWidth: 1,
        },
      },
    },
  };

  private readonly dateFormatter = new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });

  constructor(
    private readonly activeRoute: ActivatedRoute,
    private readonly indicatorsService: IndicatorsService,
  ) {}

  ngOnInit(): void {
    const key = this.activeRoute.snapshot.paramMap.get('key');
    if (!key) {
      this.loading.set(false);
      this.error.set('No se indicó qué indicador consultar.');
      return;
    }

    this.indicatorsService.getIndicatorHistorical(key).subscribe({
      next: (data) => {
        const series = [...data.serie].reverse();
        const values = series.map((item) => item.valor);
        this.indicatorName.set(data.nombre);
        this.hasData.set(values.length > 0);
        this.lineChartData.set({
          labels: series.map((item) =>
            this.dateFormatter.format(new Date(item.fecha)),
          ),
          datasets: [
            {
              data: values,
              label: data.nombre,
              borderColor: '#e74c3c',
              backgroundColor: 'rgba(231, 76, 60, 0.12)',
              borderWidth: 3,
              fill: true,
              pointStyle: 'circle',
              pointRadius: (context) => (context.chart.width < 480 ? 3 : 6),
              pointHoverRadius: (context) =>
                context.chart.width < 480 ? 6 : 10,
              pointBackgroundColor: '#e74c3c',
              pointBorderColor: 'white',
              pointBorderWidth: 2,
              tension: 0.25,
            },
          ],
        });
        this.loading.set(false);
      },
      error: (error: unknown) => {
        console.error('Unable to read historical indicator data', error);
        this.error.set('No se pudo cargar el histórico del indicador.');
        this.loading.set(false);
      },
    });
  }
}
