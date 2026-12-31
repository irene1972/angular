import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopMenuComponent } from '../../components/top-menu-component/top-menu-component';

@Component({
  imports: [RouterOutlet,TopMenuComponent],
  selector: 'app-country-layout-component',
  styleUrl: './country-layout-component.css',
  templateUrl: './country-layout-component.html',
})
export class CountryLayoutComponent {}
