import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {

   private baseUrl = 'http://localhost:8080/api/chat';

  constructor(private http: HttpClient) {}

uploadMultiple(files: FileList) {
  const formData = new FormData();

  Array.from(files).forEach(file => {
    formData.append('files', file);  // key must match backend
  });

  return this.http.post(`${this.baseUrl}/upload`, formData);
}


  list(): Observable<any> {
    return this.http.get(`${this.baseUrl}/list`);
  }

  delete(fileName: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${fileName}`);
  }
}
