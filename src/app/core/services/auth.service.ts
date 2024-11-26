import { Injectable } from '@angular/core';
import { HttpFactoryService } from './http-factory.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoggedIn: boolean = false;

  user = {
    user: 'hamo2a',
    password: 12345,
  };

  constructor(private httpService: HttpFactoryService) {}

  async login(credentials: any) {
    console.log('here');
    try {
      const response = await this.httpService.post(
        false,
        'api/v1/token/',
        credentials
      );
    } catch (e) {}
  }

  async register(data: any) {
    try {
      const response = await this.httpService.post(
        false,
        'api/v1/token/',
        data
      );
    } catch (e) {}
  }
}
