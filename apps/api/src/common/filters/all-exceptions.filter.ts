import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { GraphQLError } from 'graphql';
import type { Response } from 'express';
import { ERROR_MESSAGE } from '#constants';

// GraphQL 클라이언트가 오류 종류를 구분할 수 있도록 HTTP 상태를 코드로 바꾼다.
const GRAPHQL_CODE: Record<number, string> = {
  400: 'BAD_REQUEST',
  401: 'UNAUTHENTICATED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
};

function hasStatus(err: unknown): err is Error & { status: number } {
  return (
    err instanceof Error && 'status' in err && typeof err.status === 'number'
  );
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(err: unknown, host: ArgumentsHost) {
    // GraphQL 요청에는 HTTP 응답 객체가 없다. 예외를 그대로 돌려주면 Apollo가 GraphQL 오류로 변환한다.
    if (host.getType<string>() === 'graphql') {
      if (err instanceof HttpException) {
        return new GraphQLError(err.message, {
          extensions: {
            code: GRAPHQL_CODE[err.getStatus()] ?? 'INTERNAL_SERVER_ERROR',
          },
        });
      }
      console.error(err);
      return new GraphQLError(ERROR_MESSAGE.INTERNAL_SERVER_ERROR, {
        extensions: { code: 'INTERNAL_SERVER_ERROR' },
      });
    }

    const res = host.switchToHttp().getResponse<Response>();

    if (err instanceof HttpException) {
      const status = err.getStatus();
      const body = err.getResponse();

      const payload =
        typeof body === 'string'
          ? { message: body }
          : (body as { message?: string | string[]; details?: unknown });

      const message = Array.isArray(payload.message)
        ? payload.message.join(', ')
        : (payload.message ?? err.message);

      return res.status(status).json({
        success: false,
        message,
        ...(payload.details !== undefined && payload.details !== null
          ? { details: payload.details }
          : {}),
      });
    }

    if (hasStatus(err) && err.status >= 400 && err.status < 500) {
      return res.status(err.status).json({
        success: false,
        message: ERROR_MESSAGE.BAD_REQUEST,
      });
    }

    if (err instanceof Error && 'sqlState' in err && err.sqlState === '23503') {
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: ERROR_MESSAGE.BAD_REQUEST,
      });
    }

    console.error(err);
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: ERROR_MESSAGE.INTERNAL_SERVER_ERROR,
    });
  }
}
