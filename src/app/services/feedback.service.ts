import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Feedback } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private baseUrl = 'https://localhost:5001/api/feedback'; // ✅ Change this for production

  constructor(private http: HttpClient) {}

  submitFeedback(feedbacks: Feedback[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/submit`, feedbacks);
  }

  // Optional: Admin or speaker can view feedback by event
  getFeedbackForEvent(eventId: number): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(`${this.baseUrl}/event/${eventId}`);
  }
}
