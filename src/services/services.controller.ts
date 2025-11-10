import { Body, Controller, Get, Param, Post, Delete } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateServiceDto } from './dto/create-service.dto';
import { ServicesService } from './services.service';

@ApiTags('services')
@Controller('services')
export class ServicesController {
  constructor(private readonly services: ServicesService) {}

  @Get()
  @ApiOperation({
    summary: 'List all registered services',
    description:
      'Lists all services currently monitored.\n\n👉 For uptime statistics, see **GET /monitoring/summary**.',
  })

  findAll() {
    return this.services.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.services.findOne(+id);
  }

  @Post()
  create(@Body() dto: CreateServiceDto) {
    return this.services.create(dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.services.remove(+id);
  }
}
