import { CountryInterface } from './../../interfaces/country-interface';
import { RESTCountry } from "../../interfaces/rest-countries-interface";

export class CountryMapper {
  //static RestCountry => Country
  static mapRestCountryToCountry(restCountry: RESTCountry): CountryInterface | undefined {
    if (restCountry.data.objects.length === 0) return;
    return {
      alpha_3:restCountry.data.objects[0].codes.alpha_3 ?? '',
      capital: restCountry.data.objects[0].capitals[0].name ?? '',
      emoji: restCountry.data.objects[0].flag.emoji ?? '',
      flagSvg: restCountry.data.objects[0].flag.url_svg ?? '',
      flag:restCountry.data.objects[0].flag.url_png ?? '',
      name: restCountry.data.objects[0].names.translations['spa'].common ?? 'No name',
      population: restCountry.data.objects[0].population ?? '',
      region:restCountry.data.objects[0].region ?? '',
      subRegion:restCountry.data.objects[0].subregion ?? ''
    };
  }

  //static RestCountry[] => Country[]
  //static mapRestCountryArrayToCountryArray(restCountries: any[]): CountryInterface[] {
    //return restCountries.map(this.mapRestCountryToCountry);
    //return restCountries.map((country: any) => this.mapRestCountryToCountry(country));
  //}
}
