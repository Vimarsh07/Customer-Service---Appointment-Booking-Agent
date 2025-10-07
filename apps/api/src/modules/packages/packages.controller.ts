import { Controller, Get } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from '../../entities/package.entity';

@Controller('v1/packages')
export class PackagesController {
  constructor(@InjectRepository(Package) private repo: Repository<Package>) {}
  @Get() list() { return this.repo.find({ where: { active: true } }); }
}
