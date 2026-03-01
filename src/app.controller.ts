import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { I18nService, I18nContext, I18n } from 'nestjs-i18n';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly i18n: I18nService,
  ) {}

  @Get()
  async getHello(@I18n() i18n: I18nContext): Promise<string> {
    return await i18n.t('test.hello');
  }
}
