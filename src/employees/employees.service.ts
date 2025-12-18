import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Employee } from './entities/employee.entity';
import { ObjectId } from 'mongodb';
import { EmployeeGateway } from './gateways/employee/employee.gateway';
import { CreateEmployeeDto } from './dto/create-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly repo: MongoRepository<Employee>,
    private readonly gateway: EmployeeGateway
  ) {}

  // Q2: Ajouter
  async create(data: Partial<CreateEmployeeDto>) {
    const emp = await this.repo.save(this.repo.create(data));
    if (emp.salary > 4000) {
      this.gateway.sendAlert(emp.fullName);
    }
    return emp;
  }

  // Q3: Tout afficher
  async findAll() { return await this.repo.find(); }

  // AJOUT : Trouver un seul employé
  async findOne(Id: string) {
    const emp = await this.repo.findOneBy({_id: new ObjectId(Id)});
    if (!emp) throw new NotFoundException(`Employé ${Id} introuvable`);
    return emp;
  }

  // Q4: Supprimer
  async remove(id: string) { 
    await this.findOne(id); // Vérifie s'il existe d'abord
    return await this.repo.delete(id); 
  }

  // Q5: Chercher par nom
  async findByName(name: string) {
    return await this.repo.find({ where: { fullName: name } });
  }

  // Q6: Augmenter salaire par pourcentage
  async updateSalary(id: string, percent: number) {
    const emp = await this.findOne(id);
    // Calcul : $S_{nouveau} = S_{actuel} + (S_{actuel} \times \frac{p}{100})$
    emp.salary += (emp.salary * percent) / 100;
    return await this.repo.save(emp);
  }

  // Q7: Salaire > Moyenne
  async getAboveAverage() {
    const all = await this.repo.find();
    if (all.length === 0) return [];
    const avg = all.reduce((acc, e) => acc + e.salary, 0) / all.length;
    return all.filter(e => e.salary > avg);
  }

  // Q8: Filtrer par Rank >= num
  async getByRank(num: number) {
    return await this.repo.find({ where: { rank: { $gte: num } } });
  }
}