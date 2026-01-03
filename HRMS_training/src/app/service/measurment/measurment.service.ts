import {Injectable} from '@angular/core';
import {environment} from '../../../environments/environment';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MeasurmentService {
  private MeasurementURL = environment.rootPath + 'Property_Measurement';  // URL to web api

  constructor(private http: HttpClient) {
  }


  getAll(propertyid) {
    return (this.http.get<any[]>(this.MeasurementURL + '?' + 'sortOrder=test&currentFilter=' +
      propertyid + '&searchString&pageIndex&pageSize'));
  }

  save(data) {
    return (this.http.put(this.MeasurementURL, data));
  }

  Add(data) {
    return (this.http.post(this.MeasurementURL, data));
  }
}
