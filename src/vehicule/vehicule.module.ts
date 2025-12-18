import { Module } from '@nestjs/common';
import { VehiculeController } from './vehicule.controller';
import { VehiculeService } from './vehicule.service';
import { NotificationGateway } from './gateways/vehicule/Notification.gateway';
import { Vehicule } from './entities/vehicule.entity';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [TypeOrmModule.forFeature([Vehicule])],
  controllers: [VehiculeController],
  providers: [VehiculeService, NotificationGateway],
})
export class VehiculeModule {}
