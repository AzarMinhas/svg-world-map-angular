import { CommonModule } from '@angular/common';
import { CountryApi } from '../services/country-api';
import { Component } from '@angular/core';

@Component({
  selector: 'app-world-map',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './world-map.html',
  styleUrls: ['./world-map.css']
})
export class WorldMap {
  countryInfo: any = null;
  isLoading = false;
  error: string | null = null;

  constructor(private countryApi: CountryApi) {}
  
  fetchCountryData(code: string): void {
    this.isLoading = true;
    this.error = null;

    
    this.countryApi.getCountryInfo(code).subscribe({
      next: (response: any) => {
        const data = response?.[1]?.[0];

        if (data) {
          this.countryInfo = {
            name: data.name,
            capital: data.capitalCity,
            region: data.region.value,
            income: data.incomeLevel.value,
            lending: data.lendingType.value,
            latitude: data.latitude,
            longitude: data.longitude
          };
        } else {
          this.error = "Country not found.";
          this.countryInfo = null;
        }

        this.isLoading = false;
      },
      error: () => {
        this.error = "Failed to load country data.";
        this.isLoading = false;
        this.countryInfo = null;
      }
    });
  }
  onCountryClick(event: MouseEvent): void {
    const target = event.target as SVGElement;
    const countryCode = target.id;
    if (countryCode) {
      this.fetchCountryData(countryCode);
    }
  }
}


 