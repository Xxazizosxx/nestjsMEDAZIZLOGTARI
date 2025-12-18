import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { EmployeesService } from './employees.service';
import { EmployeesController } from './employees.controller';
import { EmployeeGateway } from './gateways/employee/employee.gateway';
import { RankMiddleware } from './middlewares/rank/rank.middleware';
@Module({
  imports: [TypeOrmModule.forFeature([Employee])],
  controllers: [EmployeesController],
  providers: [EmployeesService, EmployeeGateway],
})
export class EmployeesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(RankMiddleware)
      .forRoutes(
        { path: 'employees/AddEmploye', method: RequestMethod.POST },
        { path: 'employees/UpdateSalary/:id/:percent', method: RequestMethod.PUT }
      );
  }
}