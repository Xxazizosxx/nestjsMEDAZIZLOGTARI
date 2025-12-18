// vehicules.controller.ts
import { Controller, Post, Get, Body, Param, Delete, Put, Query } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';
import { CreateVehiculeDto } from './dto/create-vehicule.dto';
import { NotificationGateway } from './gateways/vehicule/Notification.gateway';

@Controller('vehicules')
export class VehiculeController {
  constructor(
    private readonly service: VehiculeService,
    private readonly gateway: NotificationGateway
  ) {}

  @Post('create')
  create(@Body() dto: CreateVehiculeDto) { return this.service.create(dto); }

  @Get('showVehicules') 
  findAll() { return this.service.findAll(); }

  @Get('showVehicules/:id') 
  findOne(@Param('id') id: string) { return this.service.findOne(id); }

  @Delete('DeleteVehicule/:id') 
  remove(@Param('id') id: string) { return this.service.delete(id); }

  @Put('UpdateVehicule/:id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const updated = await this.service.update(id, dto);
    if (updated && updated.Available === false) {
      this.gateway.server.emit('notification', `Vehicule ${id} is now unavailable`); // [cite: 59]
    }
    return updated;
  }

  @Get('search') 
  search(@Query('brand') brand: string, @Query('model') model: string) {
    return this.service.search(brand, model);
  }

  @Post('calculateRent/:id') 
  async calculate(@Param('id') id: string, @Body('days') days: number) {
    
    return this.service.calculateRent(id, days);
  }

  @Get('recent')
  getRecent() { return this.service.getRecent(); }
  
  @Get('total')
  getTotalAvailable() { return this.service.countAvailable(); }
}