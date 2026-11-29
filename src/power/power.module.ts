import { Module } from '@nestjs/common';
import { PowerService } from './power.service.js';
import { PowerController } from './power.controller.js';

@Module({
  providers: [PowerService],
  controllers: [PowerController],
  exports: [PowerService],
})
export class PowerModule {}
