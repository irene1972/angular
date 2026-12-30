import { AfterViewInit, Component, computed, ElementRef, inject, viewChild } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';
import { GifService } from '../../services/gif.service';
import { ScrollStateService } from '../../../shared/services/scroll-state.service';

/*
const imageUrls: string[] = [
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-1.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-2.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-3.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-4.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-5.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-6.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-7.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-8.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-9.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-10.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-11.jpg"
];
*/
@Component({
  imports: [],//GifList
  selector: 'app-trending',
  styleUrl: './trending.css',
  templateUrl: './trending.html',
})
export default class Trending implements AfterViewInit {
  
  gifService=inject(GifService);

  //gifs=computed(()=>this.gifService.trendingGifs());

  scrollStateService=inject(ScrollStateService);

  scrollDivRef=viewChild<ElementRef<HTMLDivElement>>('groupDiv');

  ngAfterViewInit(): void {
    const scrollDiv=this.scrollDivRef()?.nativeElement;
    
    if(!scrollDiv) return;

    scrollDiv.scrollTop=this.scrollStateService.trendingScrollState();

  }

  onScroll(event:Event){
    //console.log(event);
    const scrollDiv=this.scrollDivRef()?.nativeElement;
    //console.log(scrollDiv);
    if(!scrollDiv) return;

    const scrollTop=scrollDiv.scrollTop;//posición actual del scroll
    //console.log(scrollTop);
    const clientHeight=scrollDiv.clientHeight;//tamaño de la pantalla que ve el client
    //console.log(clientHeight);
    const scrollHeight=scrollDiv.scrollHeight;//maximo posible del scroll 
    //console.log(scrollHeight);
    //console.log({scrollTotal:scrollTop+clientHeight,scrollHeight});
    const isAtBottom=scrollTop+clientHeight+300>=scrollHeight;
    //console.log(isAtBottom);

    this.scrollStateService.trendingScrollState.set(scrollTop);

    if(isAtBottom){
      this.gifService.loadTrendingGifs();//cargar la siguiente página
    }
  }
}
