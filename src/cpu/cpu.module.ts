import { Module } from '@nestjs/common';
import { CpuService } from './cpu.service.js';
import { CpuController } from './cpu.controller.js';

@Module({
  providers: [CpuService],
  controllers: [CpuController]
})
export class CpuModule {}
