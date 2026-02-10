import { Injectable } from "@angular/core";
import { PagedResult } from "../../../core/models/PagedResult.model";
import { Student } from "../models/student.model";
import { HttpService } from "../../../core/services/http.service";

@Injectable({ providedIn: 'root' })
export class StudentService {
  private api = 'Students';

  constructor(private httpService: HttpService) {}

  getByDepartment(depId: string, page: number, size: number) {
    return this.httpService.get<PagedResult<Student>>(`${this.api}/department/${depId}?pageNumber=${page}&pageSize=${size}`);
  }
  create(data: any) {
    return this.httpService.post<PagedResult<Student>>(this.api, data);
  }
  update(data: any) {
    return this.httpService.put<PagedResult<Student>>(`${this.api}/${data.id}`, data);
  }
  delete(id: string) {
    return this.httpService.delete(`${this.api}/${id}`);
  }
  
}
