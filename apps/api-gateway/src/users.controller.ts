import { Body, Controller, Get, Inject, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

class CreateUserDto {
  name: string;
  email: string;
}

@Controller('users')
export class UsersController {
  constructor(@Inject('USERS_SERVICE') private readonly client: ClientProxy) {}

  @Get()
  findAll() {
    return firstValueFrom(this.client.send({ cmd: 'users.findAll' }, {}));
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return firstValueFrom(this.client.send({ cmd: 'users.findOne' }, id));
  }

  @Post()
  create(@Body() dto: CreateUserDto) {
    return firstValueFrom(this.client.send({ cmd: 'users.create' }, dto));
  }
  
}
