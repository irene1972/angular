import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-gif-list-item',
  styleUrl: './gif-list-item.css',
  templateUrl: './gif-list-item.html',
})
export class GifListItem {
  item = input.required<string>();
}
