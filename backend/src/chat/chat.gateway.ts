import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessagesService } from '../messages/messages.service';
import { UsersService } from '../users/users.service';
import { UserStatus } from '../users/user.entity';

interface SendMessageDto {
  recipientId?: string;
  groupId?: string;
  content: string;
  type?: 'text' | 'file' | 'image';
}

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private userSockets = new Map<string, string>(); // userId -> socketId

  constructor(
    private messagesService: MessagesService,
    private usersService: UsersService,
  ) {}

  async handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      this.userSockets.set(userId, client.id);
      await this.usersService.updateStatus(userId, UserStatus.ONLINE);
      this.server.emit('user:status', { userId, status: 'online' });
      console.log(`✅ کاربر وصل شد: ${userId}`);
    }
  }

  async handleDisconnect(client: Socket) {
    const userId = Array.from(this.userSockets.entries()).find(
      ([_, socketId]) => socketId === client.id,
    )?.[0];

    if (userId) {
      this.userSockets.delete(userId);
      await this.usersService.updateStatus(userId, UserStatus.OFFLINE);
      this.server.emit('user:status', { userId, status: 'offline' });
      console.log(`❌ کاربر قطع شد: ${userId}`);
    }
  }

  @SubscribeMessage('message:send')
  async handleSendMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: SendMessageDto,
  ) {
    const senderId = client.handshake.query.userId as string;

    const message = await this.messagesService.create({
      senderId,
      recipientId: data.recipientId,
      groupId: data.groupId,
      content: data.content,
      type: data.type as any || 'text',
    });

    // ارسال به گیرنده
    if (data.recipientId) {
      const recipientSocketId = this.userSockets.get(data.recipientId);
      if (recipientSocketId) {
        this.server.to(recipientSocketId).emit('message:new', message);
      }
    }

    // ارسال به گروه
    if (data.groupId) {
      this.server.to(`group:${data.groupId}`).emit('message:new', message);
    }

    return message;
  }

  @SubscribeMessage('message:typing')
  async handleTyping(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { recipientId?: string; groupId?: string },
  ) {
    const senderId = client.handshake.query.userId as string;

    if (data.recipientId) {
      const recipientSocketId = this.userSockets.get(data.recipientId);
      if (recipientSocketId) {
        this.server.to(recipientSocketId).emit('user:typing', { userId: senderId });
      }
    }

    if (data.groupId) {
      this.server.to(`group:${data.groupId}`).emit('user:typing', { userId: senderId });
    }
  }

  @SubscribeMessage('group:join')
  async handleJoinGroup(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { groupId: string },
  ) {
    client.join(`group:${data.groupId}`);
    return { success: true };
  }

  @SubscribeMessage('group:leave')
  async handleLeaveGroup(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { groupId: string },
  ) {
    client.leave(`group:${data.groupId}`);
    return { success: true };
  }
}
