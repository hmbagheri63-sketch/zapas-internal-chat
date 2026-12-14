import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

class CreateGroupDto {
  name: string;
  description?: string;
}

@Controller('groups')
@UseGuards(JwtAuthGuard)
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  async create(@Request() req, @Body() dto: CreateGroupDto) {
    return this.groupsService.create(dto.name, dto.description, req.user.id);
  }

  @Get('my')
  async getMyGroups(@Request() req) {
    return this.groupsService.findUserGroups(req.user.id);
  }
}
