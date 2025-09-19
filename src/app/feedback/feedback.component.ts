import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent {
  eventId: number = 0;
  message: string = '';

  private apiUrl = 'https://localhost:7273/api/feedback';

  // MCQ questions
  questions = [
    {
      text: 'How satisfied are you with the event?',
      options: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied'],
      selected: ''
    },
    {
      text: 'How was the speaker’s presentation?',
      options: ['Excellent', 'Good', 'Average', 'Poor'],
      selected: ''
    },
    {
      text: 'Would you recommend this event to others?',
      options: ['Yes', 'Maybe', 'No'],
      selected: ''
    }
  ];

  // Rating also as MCQ
  ratingOptions = [1, 2, 3, 4, 5];
  rating: number = 0;

  constructor(private http: HttpClient) {}

  submitFeedback() {
    if (this.rating <= 0) {
      this.message = 'Please provide a rating.';
      return;
    }

    const participantId = localStorage.getItem('participantId');
    if (!participantId) {
      this.message = 'Login required.';
      return;
    }

    // Submit each question as a feedback entry
    const requests = this.questions.map(q => {
      const dto = {
        eventId: this.eventId,
        participantId: participantId,
        question: q.text,
        answer: q.selected,
        rating: this.rating
      };
      return this.http.post(this.apiUrl, dto).toPromise();
    });

    Promise.all(requests)
      .then(() => this.message = 'Feedback submitted successfully!')
      .catch(() => this.message = 'Error submitting feedback.');
  }
}
