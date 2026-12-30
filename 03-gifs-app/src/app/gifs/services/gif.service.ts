import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';

import { environment } from '../../../environments/environment';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, Observable, tap } from 'rxjs';

/*
    {'goku':[gif1,gif2,gif3],
    'saitama':[gif1,gif2,gif3],
    'dragon ball':[gif1,gif2,gif3],}

    Record<string,Gif[]>
 */

const Gif_KEY='gifs';

const loadFromLocalStorage=()=>{
    const gifsFromLocalStorage=localStorage.getItem(Gif_KEY) ?? '{}';
    const gifs=JSON.parse(gifsFromLocalStorage);
    console.log(gifs);
    return gifs;
}

@Injectable({providedIn: 'root'})
export class GifService {
    private http=inject(HttpClient);

    trendingGifs=signal<Gif[]>([]);//[gif,gif,gif,gif,gif,...]
    trendingGifsLoading=signal(false);
    private trendingPage=signal(0);

    //[gif,gif,gif],[gif,gif,gif],...
    trendingGifGroup=computed<Gif[][]>(()=>{
        const groups=[];
        for(let i=0; i < this.trendingGifs().length; i += 3){
            groups.push(this.trendingGifs().slice(i,i+3));
        }
        console.log(groups);
        return groups;
    });

    searchHistory=signal<Record<string,Gif[]>>(loadFromLocalStorage()); //---> este lo tenemos que guardar en el local storage
    searchHistoryKeys=computed(()=>Object.keys(this.searchHistory()));

    constructor(){
        this.loadTrendingGifs();
    }

    //guardar en el local storage el searchHistory
    /*localStorage.setItem('history',JSON.stringify(this.gifService.searchHistory()));*/
    saveGifsToLocalStorage=effect(()=>{
        const historyString=JSON.stringify(this.searchHistory());
        localStorage.setItem(Gif_KEY,historyString);
    });

    loadTrendingGifs(){

        if(this.trendingGifsLoading()) return;

        this.trendingGifsLoading.set(true);

        this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`,{
            params:{
                api_key:environment.giphyApikey, 
                limit:20,
                offset:this.trendingPage()*20
            }
        }).subscribe((resp)=>{
            //console.log({resp});
            //resp.data[0].id;
            //resp.data[0].title;
            //resp.data[0].images.original.url;
            
            const gifs=GifMapper.mapGiphyItemsToGifArray(resp.data);
            this.trendingGifs.update(currentGifs=>[
                ...gifs,
                ...currentGifs
            ]);
            this.trendingPage.update((page)=>page+1);
            this.trendingGifsLoading.set(false);
            console.log({gifs});
            
        });
    }

    searchGifs(query:string):Observable<Gif[]>{
        return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`,{
            params:{
                api_key:environment.giphyApikey, 
                limit:20,
                q:query
            }
        }).pipe(
            map(({data})=>data),
            map((items)=>GifMapper.mapGiphyItemsToGifArray(items)),
            //todo: historial
            tap((items)=>{
                this.searchHistory.update(history => ({
                    ...history,
                    [query.toLowerCase()]:items
                }))
            })
        );
        //.subscribe((resp)=>{
            //const gifs=GifMapper.mapGiphyItemsToGifArray(resp.data);
            //console.log({search:gifs});
        //});
    }
    
    getHistoryGifs(query:string):Gif[]{
        return this.searchHistory()[query] ?? [];
    }
}