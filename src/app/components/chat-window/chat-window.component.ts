import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { ChatService } from 'src/app/services/chat.service';

interface Message {
  from: 'user' | 'bot';
  text: string;
}

@Component({
  selector: 'app-chat-window',
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.css']
})
export class ChatWindowComponent implements AfterViewInit  {

  messages: Message[] = [];
  userMessage = '';
  loading = false;

  @ViewChild('chatContainer') chatContainer!: ElementRef;

  constructor(private chatService: ChatService) {}

  ngAfterViewInit() {
    this.scrollToBottom();
  }

  sendMessage() {
    if (!this.userMessage.trim()) return;

    this.messages.push({ from: 'user', text: this.userMessage });

    const question = this.userMessage;
    this.userMessage = '';
    this.loading = true;

    this.chatService.sendMessage(question).subscribe({
      next: (res) => {
        this.messages.push({ from: 'bot', text: res.answer });
        this.loading = false;
        this.scrollToBottom();
      },
      error: () => {
        this.messages.push({ from: 'bot', text: 'Server error. Try again.' });
        this.loading = false;
        this.scrollToBottom();
      }
    });
  }

  private scrollToBottom() {
    setTimeout(() => {
      if (this.chatContainer) {
        this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
      }
    }, 100);
  }

}
