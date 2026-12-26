import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class SupabaseAuthGuard extends AuthGuard('jwt') {
  private readonly logger = new Logger(SupabaseAuthGuard.name);

  handleRequest<TUser>(
    err: Error | null,
    user: TUser | false,
    info?: Error,
  ): TUser {
    if (err || !user) {
      // Log only the reason: never the Authorization header or the token.
      const reason = err?.message ?? info?.message ?? 'unknown reason';
      this.logger.warn(`Authentication failed: ${reason}`);
      throw err || new UnauthorizedException();
    }
    return user;
  }
}
