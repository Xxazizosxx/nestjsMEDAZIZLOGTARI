import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeesModule } from './employees/employees.module';
import { Employee } from './employees/entities/employee.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehiculeModule } from './vehicule/vehicule.module';
import { Vehicule } from './vehicule/entities/vehicule.entity';


@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'mongodb',
      url: 'mongodb://localhost:27017/locationA', 
      entities: [Vehicule],
      synchronize: true,
    }),EmployeesModule, VehiculeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
