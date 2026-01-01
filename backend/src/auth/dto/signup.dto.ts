//src/auth/dto/signup.dto.ts
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class SignupDto {
  // Organization
  @IsNotEmpty()
  organizationName: string;

  @IsEmail()
  organizationEmail: string;

  @MinLength(6)
  organizationPassword: string;

  // Admin User
  @IsEmail()
  adminEmail: string;

  @MinLength(6)
  adminPassword: string;

  @IsNotEmpty()
  adminDesignation: string;
}
