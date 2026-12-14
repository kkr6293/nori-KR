import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { UsersModule } from './users/users.module.js';
import { HealthResolver } from './health/health.resolver.js';
import { ContentsModule } from './contents/contents.module.js';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      useGlobalPrefix: true,
      graphiql: { url: '/api/graphql' },
    }),
    UsersModule,
    ContentsModule,
  ],
  providers: [HealthResolver],
})
export class AppModule {}
