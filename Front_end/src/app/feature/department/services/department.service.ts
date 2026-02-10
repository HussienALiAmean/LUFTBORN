import { Injectable } from "@angular/core";
import { HttpService } from "../../../core/services/http.service";
import { PagedResult } from "../../../core/models/PagedResult.model";
import { Department } from "../models/department.model";


@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private api =  'Departments';

  constructor(private httpService: HttpService) {}

  getAllByPageing(page: number, size: number)
  {
    return this.httpService.get<PagedResult<Department>>( `${this.api}?pageNumber=${page}&pageSize=${size}`);
  }
  getAll()
  {
    return this.httpService.get<PagedResult<Department>>( `${this.api}`);
  }
  getById(id: string) {
    return this.httpService.get<Department>(`${this.api}/${id}`);
  }

  create(data: Partial<Department>) {
    return this.httpService.post(this.api, data);
  }

  update(id: string, data: Partial<Department>) {
    return this.httpService.put(`${this.api}/${id}`, data);
  }
  
  delete(id: string) {
    return this.httpService.delete(`${this.api}/${id}`);
  }
}
