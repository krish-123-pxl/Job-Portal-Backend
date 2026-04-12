import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export const getCurrentUser = createParamDecorator(
    (data: any, ctx: ExecutionContext) => {
        const request = ctx.switchToHttp().getRequest();
        console.log("request.user", request.user)
        return request.user;
    }
)