import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { UsersModule } from './users/users.module.js';
import { HealthResolver } from './health/health.resolver.js';
import { ContentsModule } from './contents/contents.module.js';
import { CommentsModule } from './comments/comments.module.js';
import { AuthModule } from './auth/auth.module.js';
import { StampsModule } from './stamps/stamps.module.js';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      useGlobalPrefix: true,
      // 리졸버에서 요청 헤더를 읽을 수 있도록 req를 컨텍스트에 넣는다.
      context: ({ req }: { req: unknown }) => ({ req }),
      graphiql: { url: '/api/graphql' },
    }),
    UsersModule,
    ContentsModule,
    AuthModule,
    CommentsModule,
    StampsModule,
  ],
  providers: [HealthResolver],
})
export class AppModule {}
