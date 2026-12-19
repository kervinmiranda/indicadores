import { CommonModule, registerLocaleData } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import localeEsCL from '@angular/common/locales/es-CL';
import { RouterLink } from '@angular/router';
import { IndicatorsService } from '../../services/indicators.service';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-indicators-list',
  styleUrl: './indicators-list.scss',
  templateUrl: './indicators-list.html',
})
export class IndicatorsList implements OnInit {
  constructor(public readonly indicatorsService: IndicatorsService) {}

  ngOnInit(): void {
    registerLocaleData(localeEsCL);
    this.indicatorsService.getValues();
  }
}
