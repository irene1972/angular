import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'country-top-menu-component',
  styleUrl: './top-menu-component.css',
  templateUrl: './top-menu-component.html',
})
export class TopMenuComponent {}
