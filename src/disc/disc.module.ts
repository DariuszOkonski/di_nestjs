import { Module } from '@nestjs/common';
import { DiscService } from './disc.service.js';
import { DiscController } from './disc.controller.js';

@Module({
  providers: [DiscService],
  controllers: [DiscController]
})
export class DiscModule {}
