import { Module } from '@nestjs/common';
import { CpuService } from './cpu.service.js';
import { CpuController } from './cpu.controller.js';
import { PowerModule } from '../power/power.module.js';

@Module({
  providers: [CpuService],
  controllers: [CpuController],
  imports: [PowerModule],
})
export class CpuModule {}
