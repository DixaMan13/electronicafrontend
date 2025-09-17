import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../services/notification.service';
import { Notification } from '../models/notification.model';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];
  userRole: string = ''; // e.g., 'Participant', 'Speaker', 'Admin'

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.userRole = localStorage.getItem('role') || ''; // Assuming role is stored here
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.notificationService.getNotificationsByRole(this.userRole).subscribe({
      next: (data) => this.notifications = data,
      error: (err) => console.error('Error fetching notifications', err)
    });
  }
}
