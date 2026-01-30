import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CurrencyService {
  private apiKey: string;
  private apiUrl: string;

  constructor(
    private http: HttpService,
    private config: ConfigService,
  ) {
    this.apiKey = this.config.get<string>('CURRENCY_API_KEY')!;
    this.apiUrl = this.config.get<string>('CURRENCY_API_URL')!;
  }

  async getCurrencies() {
    const res = await firstValueFrom(
      this.http.get(`${this.apiUrl}/currencies`, {
        params: { apikey: this.apiKey },
      }),
    );
    return res.data;
  }

  async convert(from: string, to: string, amount: number) {
    const res = await firstValueFrom(
      this.http.get(`${this.apiUrl}/latest`, {
        params: {
          apikey: this.apiKey,
          base_currency: from,
          currencies: to,
        },
      }),
    );

    const rate = res.data.data[to];
    return {
      from,
      to,
      amount,
      rate,
      result: rate * amount,
    };
  }

  async historical(from: string, to: string, amount: number, date: string) {
    const res = await firstValueFrom(
      this.http.get(`${this.apiUrl}/historical`, {
        params: {
          apikey: this.apiKey,
          base_currency: from,
          currencies: to,
          date,
        },
      }),
    );

    const rate = res.data.data[date][to];
    return {
      from,
      to,
      amount,
      rate,
      result: rate * amount,
      date,
    };
  }
}
