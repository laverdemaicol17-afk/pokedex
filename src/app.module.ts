
import { Module } from '@nestjs/common';
import {PokiModule} from './poki/poki.module';
import { MongooseModule } from '@nestjs/mongoose';



@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nest-poki'),
    PokiModule
  ],
  controllers: [],
  providers: [],

})
export class AppModule {}
