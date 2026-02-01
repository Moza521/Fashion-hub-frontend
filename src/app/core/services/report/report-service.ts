import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Environment } from '../../../../environment/environment';
import { IReportRes } from '../../models/report.model';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private apiURl = Environment.API_URL + 'report';
  constructor(private _http: HttpClient) {}

  getReport(startDate?: string, endDate?: string) {
    let queryParams = new HttpParams();
    if (startDate) queryParams = queryParams.append('startDate', startDate);
    if (endDate) queryParams = queryParams.append('endDate', endDate);

    return this._http.get<IReportRes>(this.apiURl, { params: queryParams });
  }
}
