import { MessageType } from '../enums/MessageType';

export interface IMessage {
  text: string;
  type: MessageType;
  id: number;
}
