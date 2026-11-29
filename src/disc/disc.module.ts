import { Module } from '@nestjs/common';
import { DiscService } from './disc.service.js';
import { PowerModule } from '../power/power.module.js';

@Module({
  providers: [DiscService],
  imports: [PowerModule],
  exports: [DiscService],
})
export class DiscModule {}
