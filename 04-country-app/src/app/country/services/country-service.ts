import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { RESTCountry } from '../interfaces/rest-countries-interface';
import { delay, map, Observable } from 'rxjs';
import { CountryInterface } from '../interfaces/country-interface';
import { CountryMapper } from '../mappers/country-mapper/country-mapper';

@Service()
export class CountryService {
    private http=inject(HttpClient);

    private headers = new HttpHeaders({
        'Authorization': `Bearer ${environment.API_KEY}`
    });

    searchByCapital(query:string):Observable<CountryInterface | undefined>{
        query=query.toLowerCase();

        return this.http.get<RESTCountry>(`${environment.API_URL}/capitals/${query}`, { headers: this.headers })
            .pipe(
                //map(CountryMapper.mapRestCountryToCountry)
                map(restCountry=>{
                    if(restCountry === undefined) return;
                    return CountryMapper.mapRestCountryToCountry(restCountry);
                }),
                delay(2000)
            );
    }

    searchByCountry(query:string){
        query=query.toLowerCase();

        //return this.http.get(`${environment.API_URL}?q=${query}`, { headers: this.headers });
        return this.http.get<RESTCountry>(`${environment.API_URL}?q=${query}`, { headers: this.headers })
            .pipe(
                //map(CountryMapper.mapRestCountryToCountry)
                map(restCountry=>{
                    if(restCountry === undefined) return;
                    return CountryMapper.mapRestCountryToCountry(restCountry);
                }),
                delay(2000)
            );
    }

    searchCountryByAlpha_2(code:string){

        return this.http.get<RESTCountry>(`${environment.API_URL}/codes.alpha_3/${code}`, { headers: this.headers })
            .pipe(
                //map(CountryMapper.mapRestCountryToCountry)
                map(restCountry=>{
                    if(restCountry === undefined) return;
                    return CountryMapper.mapRestCountryToCountry(restCountry);
                }),
                delay(2000)
            );
    }
}
