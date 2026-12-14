import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message, MessageType } from './message.entity';

interface CreateMessageDto {
  senderId: string;
  recipientId?: string;
  groupId?: string;
  content: string;
  type?: MessageType;
}

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private messagesRepository: Repository<Message>,
  ) {}

  async create(dto: CreateMessageDto): Promise<Message> {
    const message = this.messagesRepository.create(dto);
    return this.messagesRepository.save(message);
  }

  async findConversation(userId1: string, userId2: string): Promise<Message[]> {
    return this.messagesRepository
      .createQueryBuilder('message')
      .where(
        '(message.senderId = :userId1 AND message.recipientId = :userId2) OR (message.senderId = :userId2 AND message.recipientId = :userId1)',
        { userId1, userId2 },
      )
      .andWhere('message.isDeleted = false')
      .orderBy('message.createdAt', 'ASC')
      .getMany();
  }

  async findGroupMessages(groupId: string): Promise<Message[]> {
    return this.messagesRepository.find({
      where: { groupId, isDeleted: false },
      order: { createdAt: 'ASC' },
      relations: ['sender'],
    });
  }

  async search(userId: string, query: string): Promise<Message[]> {
    return this.messagesRepository
      .createQueryBuilder('message')
      .where('(message.senderId = :userId OR message.recipientId = :userId)', { userId })
      .andWhere('message.content ILIKE :query', { query: `%${query}%` })
      .andWhere('message.isDeleted = false')
      .orderBy('message.createdAt', 'DESC')
      .limit(50)
      .getMany();
  }

  async pinMessage(messageId: string): Promise<void> {
    await this.messagesRepository.update(messageId, { isPinned: true });
  }

  async deleteMessage(messageId: string): Promise<void> {
    await this.messagesRepository.update(messageId, { isDeleted: true });
  }
}
