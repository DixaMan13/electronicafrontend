import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Feedback } from '../models/feedback.model';

@Component({
  selector: 'app-feedback', 
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent {
  eventID = 1;
  participantID = 123;
  submitted = false;

  questions = [
    {
      questionText: 'How would you rate the course content?',
      options: ['Excellent', 'Good', 'Average', 'Poor'],
      selectedOption: '',
      rating: 5
    },
    {
      questionText: 'How was the speaker’s delivery?',
      options: ['Excellent', 'Good', 'Average', 'Poor'],
      selectedOption: '',
      rating: 4
    }
  ];

  constructor(private http: HttpClient) {}

  submitFeedback() {
    const feedbackList: Feedback[] = this.questions.map(q => ({
      eventID: this.eventID,
      participantID: this.participantID,
      question: q.questionText,
      answer: q.selectedOption,
      rating: q.rating
    }));

    this.http.post('https://localhost:5001/api/feedback/submit', feedbackList)
      .subscribe({
        next: () => this.submitted = true,
        error: (err) => console.error('Error submitting feedback', err)
      });
  }
}
