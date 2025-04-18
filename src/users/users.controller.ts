import { Body, Controller, Post, UnauthorizedException, Get, UseGuards, Request, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserResponseDto } from './dto/user-response.dto';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post('register')
  async register(@Body() registerUserDto: RegisterUserDto) {
    return this.usersService.createUser(registerUserDto);
  }

  @Post('login')
  async login(@Body() Body: any) {

    const user = await this.usersService.validateUser(Body.email, Body.password);
    

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    return this.usersService.login(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Request() req): Promise<UserResponseDto> {

    console.log(req.user,'==>>req.user.')

    const user = await this.usersService.findById(req.user.userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const { password, ...result } = user.toObject();
    return result;
  }
} 