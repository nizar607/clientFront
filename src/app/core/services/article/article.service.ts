import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { ArticleModel } from "../../../store/Article/article.model";
import { TokenStorageService } from '../token-storage.service';
import { UriParamService } from '../uri-param.service';

const API_URL = GlobalComponent.API_URL + 'article';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  constructor(private http: HttpClient, private sharedService: TokenStorageService, private uriParamService: UriParamService) {
  }

  /***
   * Get
   */
  fetchData(): Observable<any[]> {
    console.log("user test here ",this.sharedService.getUser());
    if (this.sharedService.getUser() != null)
      return this.http.get<any[]>(`${API_URL}`);

    const website = this.uriParamService.getCurrentUriParam();
    return this.http.get<any[]>(`${API_URL}/by-website/${website}`);
  }

  fetchFavoriteArticlesByUserData(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/favorites`);
  }
  fetchSingleArticleData(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/details/${id}`);
  }

  search(searchInput: string, minPrice: number, maxPrice: number, categories: number[]): Observable<any[]> {
    if (this.sharedService.getUser() != null) {
      // User is connected - use regular search
      return this.http.get<any[]>(`${API_URL}/search?searchValue=${searchInput}&minPrice=${minPrice}&maxPrice=${maxPrice}&categories=${categories}`);
    } else {
      // User is not connected - use search by website
      const website = this.uriParamService.getCurrentUriParam();
      return this.http.get<any[]>(`${API_URL}/search/by-website?website=${website}&searchValue=${searchInput}&minPrice=${minPrice}&maxPrice=${maxPrice}&categories=${categories}`);
    }
  }

  addData(newData: FormData): Observable<any[]> {
    console.log("new article", newData);
    return this.http.post<any>(API_URL, newData);
  }

  updateData(id: number, updatedData: any): Observable<any[]> {
    return this.http.put<any[]>(`${API_URL}/${id}`, updatedData);
  }

  deleteData(id: string): Observable<any[]> {
    return this.http.delete<any[]>(`${API_URL}/${id}`);
  }
}
