import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'usuario@email.com' })
  email: string;

  @ApiProperty({ example: 'senhaSegura123' })
  password: string;

  @ApiPropertyOptional({ example: 'Fulano' })
  name?: string;
}
