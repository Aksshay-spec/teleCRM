//src/user/user.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { AccessLevel } from '@/common/enums/access-level.enum';
import { PasswordUtil } from '@/common/utils/password.util';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async createAdminUser(data: {
    email: string;
    password: string;
    designation: string;
    organizationId: string;
  }) {
    const hashedPassword = await PasswordUtil.hash(data.password);

    return this.prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        designation: data.designation,
        accessLevel: AccessLevel.L1,
        organizationId: data.organizationId,
      },
    });
  }
}
