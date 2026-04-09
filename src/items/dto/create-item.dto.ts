import { ApiProperty } from '@nestjs/swagger';

export class CreateItemDto {
  @ApiProperty({ example: 'contato@email.com' })
  email: string;

  @ApiProperty({ example: 'Meu item' })
  nome: string;

  @ApiProperty({
    example: 'https://exemplo.com/imagem.png',
    description: 'URL ou dados da imagem (texto longo)',
  })
  image: string;

  @ApiProperty({ example: 1 })
  authorId: number;
}
