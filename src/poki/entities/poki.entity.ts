import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose"
import { Document} from "mongoose";



@Schema()
export class Poki extends Document{

    @Prop({
        unique: true,
        index: true,
        required: true,
    })
    name: string;

    @Prop({
        unique: true,
        index: true,
        required:true,
        min: 1,
    })
    no: number;

    @Prop({
        default: false, 
        index: true,
    })
    isCaptured: boolean;
}

export const pokiSchema = SchemaFactory.createForClass(Poki)