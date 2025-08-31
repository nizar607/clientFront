import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { CategoryModel } from "../../../store/Category/category.model";
import { UriParamService } from '../uri-param.service';

const API_URL = GlobalComponent.API_URL + 'category';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  constructor(private http: HttpClient, private uriParamService: UriParamService) {
  }

  /***
   * Get
   */
  fetchData(): Observable<any[]> {
    const website = this.uriParamService.getCurrentUriParam();
    return this.http.get<any[]>(`${API_URL}/by-website/${website}`);
  }

  addData(newData: FormData): Observable<any[]> {
    console.log("new category", newData);
    return this.http.post<any>(API_URL, newData);
  }

  updateData(id: number, updatedData: any): Observable<any[]> {
    return this.http.put<any[]>(`${API_URL}/${id}`, updatedData);
  }

  deleteData(id: string): Observable<any[]> {
    return this.http.delete<any[]>(`${API_URL}/${id}`);
  }
}
