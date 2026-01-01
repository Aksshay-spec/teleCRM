//src/organization/organization.module.ts
import { Module } from '@nestjs/common';
import { OrganizationService } from './organization.service';

@Module({
  providers: [OrganizationService],
  exports: [OrganizationService],
})
export class OrganizationModule {}
