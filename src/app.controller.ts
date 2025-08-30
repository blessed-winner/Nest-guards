import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './public.decorator';
import { PublicGuard } from './public.guard';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
   
  @Public()
  @UseGuards(PublicGuard)
  @Get('public')
  getPublic(){
    return "This route is public"
  }

   @UseGuards(PublicGuard)
   @Get('protected')
  getProtected(){
    return "This route is protected"
  }
    
}

