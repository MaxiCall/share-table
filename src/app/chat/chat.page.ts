import { Component, ElementRef, OnInit, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

type MessageType = 'system' | 'guest' | 'host' | 'own' | 'checkin';

interface ChatMessage {
  type: MessageType;
  author?: string;
  authorTag?: string; 
  text: string;
}

interface Icebreaker {
  label: string;
  question: string;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent]
})
export class ChatPage implements OnInit, AfterViewChecked {

  @ViewChild('scrollAnchor') scrollAnchor!: ElementRef<HTMLDivElement>;

  eventTitle: string = "Za'atar & Kibbeh Night";
  eventMeta: string = '6 guests · hosted by Amina';

  messages: ChatMessage[] = [
    { type: 'system', text: 'Ahlan wa sahlan everyone! 🤗 The kibbeh is marinating. Address is now unlocked in your event card.' },
    { type: 'guest', author: 'Giulia', text: 'So excited! Should I bring anything?' },
    { type: 'host', author: 'Amina', authorTag: 'Host', text: 'Just yourself 😊 Marco is bringing a nut-free dessert since Sofia has an allergy.' },
  ];

  icebreakerPool: Icebreaker[] = [
    { label: 'FOOD-STORY ICEBREAKER', question: "What's the one dish that instantly reminds you of home?" },
    { label: 'FOOD-STORY ICEBREAKER', question: 'What smell takes you straight back to your grandmother\'s kitchen?' },
    { label: 'FOOD-STORY ICEBREAKER', question: 'If you could only eat one cuisine forever, which would it be?' },
  ];
  icebreakerIndex: number = 0;
  icebreakerAnswered: boolean = false;

  postIcebreakerMessages: ChatMessage[] = [
    { type: 'own', text: "For me it's my mum's ragù — Sunday afternoons in Bologna 🍅" },
    { type: 'guest', author: 'Sofia', text: 'Mine is arepas! Thank you for making it nut-safe 🙏' },
  ];

  showCheckinBanner: boolean = true;

  draft: string = '';

  constructor(private router: Router) { }

  ngOnInit() { }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  get currentIcebreaker(): Icebreaker {
    return this.icebreakerPool[this.icebreakerIndex];
  }

  shuffleIcebreaker() {
    this.icebreakerIndex = (this.icebreakerIndex + 1) % this.icebreakerPool.length;
  }

  answerIcebreaker() {
    this.icebreakerAnswered = true;
    // Muestra las respuestas de ejemplo que ya vienen "guardadas" para este icebreaker
    this.messages.push(...this.postIcebreakerMessages);
  }

  sendMessage() {
    const text = this.draft.trim();
    if (!text) return;

    this.messages.push({ type: 'own', text });
    this.draft = '';
  }

  goBack() {
    this.router.navigate(['/ricette']);
  }

  private scrollToBottom() {
    try {
      this.scrollAnchor?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'end' });
    } catch { }
  }
}