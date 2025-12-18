import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Vehicule } from './entities/vehicule.entity';
import { CreateVehiculeDto } from './dto/create-vehicule.dto';
import { NotificationGateway } from './gateways/vehicule/Notification.gateway';

@Injectable()
export class VehiculeService {
  constructor(
    @InjectRepository(Vehicule)
    private readonly repo: MongoRepository<Vehicule>,
    private readonly gateway: NotificationGateway
  ) {}

  async create(data: CreateVehiculeDto) {
    const vehicule = await this.repo.create(data); 
    return  this.repo.save(vehicule);
  }

  async findAll() { 
    return await this.repo.find(); 
  }

  async findOne(id: string) {
    const vehicule = await this.repo.findOneBy({ _id: new ObjectId(id) });
    if (!vehicule) throw new NotFoundException(`Vehicule ${id} not found`);
    return vehicule;
  }

  async delete(id: string) {
    const vehicule = await this.findOne(id);
    return await this.repo.delete(vehicule._id);
  }

  async update(id: string, dto: Partial<CreateVehiculeDto>) {
    const vehicule = await this.findOne(id);
    
    Object.assign(vehicule, dto);
    const updated = await this.repo.save(vehicule);

    if (updated.Available === false) {
      this.gateway.server.emit('notification', `Vehicle ${updated.Brand} is now unavailable`);
    }
    return updated;
  }

  async search(brand: string, model: string) {
    return await this.repo.find({ where: { brand, model } });
  }

  async calculateRent(id: string, days: number) {
    const vehicule = await this.findOne(id);
    return { totalCost: vehicule.PricePerDay * days };
  }

  async getRecent() {
    return await this.repo.find({ where: { year: { $gt: 2020 } } });
  }

  async countAvailable() {
    return await this.repo.count({ Available: true });
  }
}