import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpFactoryService } from './../../core/services/http-factory.service';

@Injectable({
  providedIn: 'root',
})
export class NewsService {
  constructor(
    private httpClient: HttpClient,
    // private publichttp,
    // private authhttp,
    private httpservice: HttpFactoryService
  ) {}

  public getNews(
    limit?: number,
    offset?: number,
    slug?: string,
    ordering?: 'published_at' | '-published_at' | 'name' | '-name'
  ) {
    //set query strings
    let queryStrings = '?';
    if (slug) {
      queryStrings += `category___metadata__slug__in=${slug}&`;
    }
    if (limit) {
      queryStrings += `limit=${limit}&`;
    }
    if (offset) {
      queryStrings += `offset=${offset}&`;
    }
    if (ordering) {
      queryStrings += `o=${ordering}&`;
    }
    //remove last &
    queryStrings = queryStrings.slice(0, -1);
    // this.publichttp.get('');
    // this.HttpFactoryService.get(false, url);

    return this.httpClient.get('');
  }

  getNewsBySlug(slug: string) {
    // this.privatehttp.get();
    // this.HttpFactoryService.get(true, url);
    // return this.httpClient.get(`${''}${slug}/`);
  }
}
