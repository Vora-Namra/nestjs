import { SetMetadata } from '@nestjs/common';

// Marks a route as skippable by the global JwtAuthGuard.
// Used on: register, login, and the public redirect route.
export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
