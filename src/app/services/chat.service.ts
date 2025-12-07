import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface ChatRequest {
  question: string;
}

interface ChatResponse {
  answer: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {

   private apiUrl = 'http://localhost:8080/api/chat';

  constructor(private http: HttpClient) {}

  sendMessage(question: string): Observable<ChatResponse> {
    const body: ChatRequest = { question };
    return this.http.post<ChatResponse>(this.apiUrl, body);
  }
}
