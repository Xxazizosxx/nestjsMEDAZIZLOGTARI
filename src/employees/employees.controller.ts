import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly service: EmployeesService) {}

  @Post('AddEmploye')
  add(@Body() body: CreateEmployeeDto) { return this.service.create(body); }

  @Get('showEmployees')
  getAll() { return this.service.findAll(); }

  @Get('showEmployee/:id')
  getOne(@Param('id') id: string) { return this.service.findOne(id); }

  @Delete('DeleteEmploye/:id')
  delete(@Param('id') id: string) { return this.service.remove(id); }

  @Get('GetEmployeeByName/:name')
  getByName(@Param('name') name: string) {
   return this.service.findByName(name); }

  @Put('UpdateSalary/:id/:percent')
  update(@Param('id') id: string, @Param('percent') p: string) { 
    return this.service.updateSalary(id, Number(p)); 
  }

  @Get('GetAboveAverage')
  getAbove() { return this.service.getAboveAverage(); }

  @Get('GetByRank/:num')
  getByRank(@Param('num') num: string) { return this.service.getByRank(Number(num)); }
}