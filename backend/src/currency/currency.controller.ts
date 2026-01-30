import { Controller, Get, Query } from '@nestjs/common';
import { CurrencyService } from './currency.service';

@Controller('currency')
export class CurrencyController {
  constructor(private service: CurrencyService) {}

  @Get('list')
  getCurrencies() {
    return this.service.getCurrencies();
  }

  @Get('convert')
  convert(
    @Query('from') from: string,
    @Query('to') to: string,
    @Query('amount') amount: number,
  ) {
    return this.service.convert(from, to, Number(amount));
  }

  @Get('historical')
  historical(
    @Query('from') from: string,
    @Query('to') to: string,
    @Query('amount') amount: number,
    @Query('date') date: string,
  ) {
    return this.service.historical(from, to, Number(amount), date);
  }
}
