import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FeedbackComponent } from './feedback/feedback.component';
import { NotificationsComponent } from './notifications/notifications.component';

const routes: Routes = [ { path: 'feedback', component: FeedbackComponent },
                          { path: 'notifications', component: NotificationsComponent },];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
