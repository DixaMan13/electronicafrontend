import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notification } from '../models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private baseUrl = 'https://your-api-url.com/api/notifications'; // Update this URL

  constructor(private http: HttpClient) {}

  // Get all notifications
  getNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(this.baseUrl);
  }

  // Get notifications for a specific role
  getNotificationsByRole(role: string): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.baseUrl}/role/${role}`);
  }

  // Create a new notification
  createNotification(notification: Notification): Observable<Notification> {
    return this.http.post<Notification>(this.baseUrl, notification);
  }

  // Delete a notification
  deleteNotification(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
