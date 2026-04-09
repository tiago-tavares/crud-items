import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@ApiTags('items')
@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @ApiBody({
    type: CreateItemDto,
    description: 'Objeto para criação de um novo item',
  })
  @Post()
  @ApiOperation({ summary: 'Criar item' })
  @ApiResponse({ status: 201, description: 'Item criado com sucesso.' })
  create(@Body() createItemDto: CreateItemDto) {
    return this.itemsService.create(createItemDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar itens' })
  @ApiResponse({ status: 200, description: 'Lista de itens retornada.' })
  findAll() {
    return this.itemsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar item por id' })
  @ApiParam({ name: 'id', description: 'ID numérico do item', example: 1 })
  @ApiResponse({ status: 200, description: 'Item encontrado.' })
  findOne(@Param('id') id: string) {
    return this.itemsService.findOne(+id);
  }

  @ApiBody({
    type: UpdateItemDto,
    description: 'Campos opcionais para atualização do item',
  })
  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar item' })
  @ApiParam({ name: 'id', description: 'ID numérico do item', example: 1 })
  @ApiResponse({ status: 200, description: 'Item atualizado.' })
  update(@Param('id') id: string, @Body() updateItemDto: UpdateItemDto) {
    return this.itemsService.update(+id, updateItemDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover item' })
  @ApiParam({ name: 'id', description: 'ID numérico do item', example: 1 })
  @ApiResponse({ status: 200, description: 'Item removido.' })
  remove(@Param('id') id: string) {
    return this.itemsService.remove(+id);
  }
}
