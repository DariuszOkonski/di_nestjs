import { Controller } from '@nestjs/common';
import { CpuService } from '../cpu/cpu.service.js';
import { DiscService } from '../disc/disc.service.js';

@Controller('computer')
export class ComputerController {
  constructor(
    private cpuService: CpuService,
    private discService: DiscService,
  ) {}

  run() {
    this.cpuService.compute(1, 2);
    this.discService.getData();
  }
}
