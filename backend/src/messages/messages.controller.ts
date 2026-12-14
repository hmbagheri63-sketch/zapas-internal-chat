import { Controller, Get, Query, Param, UseGuards, Request } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('messages')
@UseGuards(JwtAuthGuard)
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Get('conversation/:userId')
  async getConversation(@Request() req, @Param('userId') userId: string) {
    return this.messagesService.findConversation(req.user.id, userId);
  }

  @Get('group/:groupId')
  async getGroupMessages(@Param('groupId') groupId: string) {
    return this.messagesService.findGroupMessages(groupId);
  }

  @Get('search')
  async search(@Request() req, @Query('q') query: string) {
    return this.messagesService.search(req.user.id, query);
  }
}
