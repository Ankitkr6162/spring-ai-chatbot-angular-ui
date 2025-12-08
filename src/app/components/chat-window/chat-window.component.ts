import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { ChatService } from 'src/app/services/chat.service';
import { DocumentService } from 'src/app/services/document.service';

interface Message {
  from: 'user' | 'bot';
  text: string;
  time: string;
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
  darkMode = false;

  @ViewChild('chatContainer') chatContainer!: ElementRef;

  constructor(private chatService: ChatService, private documentService: DocumentService) {}

  ngAfterViewInit() {
    this.scrollToBottom();
  }

  sendMessage() {
    if (!this.userMessage.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    this.messages.push({ from: 'user', text: this.userMessage, time });

    const question = this.userMessage;
    this.userMessage = '';
    this.loading = true;

    this.chatService.sendMessage(question).subscribe({
      next: (res) => {
        this.messages.push({ from: 'bot', text: res.answer, time });
        this.loading = false;
        this.scrollToBottom();
      },
      error: () => {
        this.messages.push({ from: 'bot', text: 'Server error, please try again.', time });
        this.loading = false;
        this.scrollToBottom();
      }
    });
  }

  uploadDocuments(event: any) {
  const files: FileList = event.target.files;
  if (!files || files.length === 0) return;

  this.loading = true;

  this.documentService.uploadMultiple(files).subscribe({
    next: () => {
      this.loading = false;
      // Optional: confirm message to user
      this.messages.push({
        from: 'bot',
        text: 'Document(s) uploaded successfully.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      this.scrollToBottom();
    },
    error: () => {
      this.loading = false;
      this.messages.push({
        from: 'bot',
        text: 'Failed to upload document(s).',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      this.scrollToBottom();
    }
  });
}


  private scrollToBottom() {
    setTimeout(() => {
      if (this.chatContainer) {
        this.chatContainer.nativeElement.scrollTop =
          this.chatContainer.nativeElement.scrollHeight;
      }
    }, 100);
  }

}
