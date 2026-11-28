import { Module } from '@nestjs/common';
import { ComputerService } from './computer.service.js';
import { ComputerController } from './computer.controller.js';

@Module({
  providers: [ComputerService],
  controllers: [ComputerController]
})
export class ComputerModule {}
