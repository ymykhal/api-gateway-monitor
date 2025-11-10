import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  baseUrl: string;

  @ApiProperty({ required: false })
  description?: string;

  @ApiProperty({ required: false, default: 5 })
  checkIntervalMinutes?: number;
}
