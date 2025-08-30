import { ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { IS_PUBLIC_KEY } from "./public.decorator";

@Injectable()
export class PublicGuard{
    constructor(private reflector:Reflector){}
    canActivate(ctx:ExecutionContext){
       const isPublic = this.reflector.get<boolean>(IS_PUBLIC_KEY,ctx.getHandler())
       if(isPublic) return true;
       return false;
    }
}