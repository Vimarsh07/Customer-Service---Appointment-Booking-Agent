import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule, FormsModule],
  template: `
  <div style="max-width:720px;margin:20px auto;font-family:system-ui">
    <h2>Driving School Agent</h2>
    <label>Role:
      <select [(ngModel)]="role">
        <option>STUDENT</option>
        <option>INSTRUCTOR</option>
        <option>ADMIN</option>
      </select>
    </label>
    <div style="border:1px solid #ddd;padding:12px;height:320px;overflow:auto;margin:12px 0;background:#fafafa">
      <div *ngFor="let m of messages">
        <div><strong>{{m.from}}:</strong> {{m.text}}</div>
      </div>
    </div>
    <input [(ngModel)]="input" (keyup.enter)="send()" placeholder="Ask about packages, schedule, cancel..." style="width:80%">
    <button (click)="send()">Send</button>
  </div>
  `
})
export class AppComponent {
  role: 'STUDENT'|'INSTRUCTOR'|'ADMIN' = 'STUDENT';
  input = '';
  messages: {from: 'me'|'bot', text: string}[] = [];
  constructor(private http: HttpClient) {}
  send() {
    const text = this.input.trim();
    if (!text) return;
    this.messages.push({ from: 'me', text });
    this.input = '';
    this.http.post<any>('http://localhost:4000/v1/agent/chat', { role: this.role, message: text })
      .subscribe(res => {
        const reply = res.reply ? res.reply : `✔ ${res.tool} → ${JSON.stringify(res.output)}`;
        this.messages.push({ from: 'bot', text: reply });
      }, err => this.messages.push({ from: 'bot', text: 'Error: ' + (err?.error?.message || err.statusText) }));
  }
}

bootstrapApplication(AppComponent);
