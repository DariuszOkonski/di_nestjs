import { Module } from '@nestjs/common';
import { DiscService } from './disc.service.js';
import { DiscController } from './disc.controller.js';
import { PowerModule } from '../power/power.module.js';

@Module({
  providers: [DiscService],
  controllers: [DiscController],
  imports: [PowerModule],
})
export class DiscModule {}
