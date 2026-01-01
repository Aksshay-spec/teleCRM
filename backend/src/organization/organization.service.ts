//src/organization/organization.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { AccessLevel } from '@/common/enums/access-level.enum';
import { PasswordUtil } from '@/common/utils/password.util';

@Injectable()
export class OrganizationService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrganization(data: {
    name: string;
    email: string;
    password: string;
  }) {
    const hashedPassword = await PasswordUtil.hash(data.password);

    return this.prisma.organization.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        accessLevel: AccessLevel.L1,
      },
    });
  }
}
