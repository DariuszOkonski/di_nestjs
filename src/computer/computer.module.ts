import { Module } from '@nestjs/common';
import { ComputerService } from './computer.service.js';
import { CpuModule } from '../cpu/cpu.module.js';
import { DiscModule } from '../disc/disc.module.js';
import { ComputerController } from './computer.controller.js';

@Module({
  providers: [ComputerService],
  imports: [CpuModule, DiscModule],
  controllers: [ComputerController],
})
export class ComputerModule {}
