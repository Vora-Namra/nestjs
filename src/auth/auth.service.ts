import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    // Step 1: check if email already used
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    // Step 2: hash the password (never save plain text passwords)
    const passwordHash = await bcrypt.hash(dto.password, 10);

    // Step 3: create User + Workspace together (One-to-One relation)
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        workspace: {
          create: { name: dto.workspaceName },
        },
      },
      include: { workspace: true },
    });

    // Step 4: generate JWT token and return it
    return this.generateToken(user.id, user.workspace!.id, user.email);
  }

  async login(dto: LoginDto) {
    // Step 1: find the user by email
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: { workspace: true },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Step 2: compare given password with saved hash
    const isPasswordCorrect = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );
    if (!isPasswordCorrect) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Step 3: generate JWT token and return it
    return this.generateToken(user.id, user.workspace!.id, user.email);
  }

  // Small private helper so register() and login() don't repeat this code
  private generateToken(userId: string, workspaceId: string, email: string) {
    const payload = { userId, workspaceId, email };
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: { id: userId, workspaceId, email },
    };
  }
}
