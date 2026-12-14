import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Group } from './group.entity';

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private groupsRepository: Repository<Group>,
  ) {}

  async create(name: string, description: string, creatorId: string): Promise<Group> {
    const group = this.groupsRepository.create({
      name,
      description,
      creatorId,
    });
    return this.groupsRepository.save(group);
  }

  async findUserGroups(userId: string): Promise<Group[]> {
    return this.groupsRepository
      .createQueryBuilder('group')
      .leftJoinAndSelect('group.members', 'member')
      .where('member.id = :userId', { userId })
      .getMany();
  }

  async findById(id: string): Promise<Group> {
    return this.groupsRepository.findOne({
      where: { id },
      relations: ['members'],
    });
  }

  async addMember(groupId: string, userId: string): Promise<void> {
    // این کد باید تکمیل بشه با relation management
  }

  async removeMember(groupId: string, userId: string): Promise<void> {
    // این کد باید تکمیل بشه با relation management
  }
}
