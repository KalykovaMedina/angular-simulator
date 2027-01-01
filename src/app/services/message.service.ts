import { Injectable } from '@angular/core';
import { IMessage } from '../../interfaces/Message.interfaces';
import { MessageType } from '../../enums/MessageType';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private messages: IMessage[] = [];

  addMessage(text: string, type: MessageType): void {
    const message: IMessage = {
      id: Date.now(),
      text: text,
      type: type,
    };
    this.messages.unshift(message);
    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }

  closeMessage(id: number): void {
    const index = this.messages.findIndex((message) => {
      return message.id === id;
    });
    if (index !== -1) {
      this.messages.splice(index, 1);
    }
  }

  getMessages(): IMessage[] {
    return this.messages;
  }
}
