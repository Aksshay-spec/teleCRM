//src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto';
import { OrganizationService } from '@/organization/organization.service';
import { UserService } from '@/user/user.service';
import { PrismaService } from '@/prisma/prisma.service';
import { PasswordUtil } from '@/common/utils/password.util';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly organizationService: OrganizationService,
    private readonly userService: UserService,
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // =====================
  // SIGNUP (UNCHANGED)
  // =====================
  async signup(dto: SignupDto) {
    const organization = await this.organizationService.createOrganization({
      name: dto.organizationName,
      email: dto.organizationEmail,
      password: dto.organizationPassword,
    });

    const adminUser = await this.userService.createAdminUser({
      email: dto.adminEmail,
      password: dto.adminPassword,
      designation: dto.adminDesignation,
      organizationId: organization.id,
    });

    return {
      message: 'Organization and admin user created successfully',
      organizationId: organization.id,
      adminUserId: adminUser.id,
    };
  }

  // =====================
  // LOGIN (NEW)
  // =====================
  async login(email: string, password: string) {
    // 1️⃣ Try organization login (L1)
    const organization = await this.prisma.organization.findUnique({
      where: { email },
    });

    if (organization) {
      const isValid = await PasswordUtil.compare(
        password,
        organization.password,
      );

      if (!isValid) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const payload = {
        sub: organization.id,
        accessLevel: organization.accessLevel,
        organizationId: organization.id,
      };

      return {
        accessToken: this.jwtService.sign(payload),
        accessLevel: organization.accessLevel,
      };
    }

    // 2️⃣ Try user login (L1 / L2 / L3)
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await PasswordUtil.compare(password, user.password);

    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      accessLevel: user.accessLevel,
      organizationId: user.organizationId,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      accessLevel: user.accessLevel,
    };
  }
}
