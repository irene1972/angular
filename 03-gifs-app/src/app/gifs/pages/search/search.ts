import { Component, inject, signal } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';
import { GifService } from '../../services/gif.service';
import { Gif } from '../../interfaces/gif.interface';

@Component({
  imports: [GifList],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export default class Search {

  gifService=inject(GifService);
  gifs=signal<Gif[]>([]);

  onSearch(query:string){
    //console.log({query});
    this.gifService.searchGifs(query).subscribe((resp)=>{
      //console.log(resp);
      this.gifs.set(resp);
    });

  }
}
