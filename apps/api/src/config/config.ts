import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().int().min(1),
  DATABASE_URL: z.string().min(1),
  CORS_ORIGINS: z.string().optional().default(''),
  // TourAPI 수집(sync:tourapi)에만 필요하다. 없으면 수집만 실행할 수 없다.
  TOURAPI_KEY: z.string().optional(),
  // 로그인 토큰 서명용 비밀값(32자 이상). 없으면 토큰 로그인을 쓸 수 없다.
  AUTH_TOKEN_SECRET: z.string().min(32).optional(),
  // 설명 영어 번역(Gemini)용. 키가 없으면 번역만 건너뛴다. 모델 이름은 Google AI Studio에서 확인한다.
  GEMINI_API_KEY: z.string().min(1).optional(),
  GEMINI_MODEL: z.string().min(1).default('gemini-3.5-flash-lite'),
  // Google OAuth 클라이언트. 없으면 Google 로그인을 쓸 수 없다.
  GOOGLE_CLIENT_ID: z.string().min(1).optional(),
  GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),
});

const parseEnvironment = () => {
  try {
    return envSchema.parse({
      NODE_ENV: process.env.NODE_ENV,
      PORT: process.env.PORT,
      DATABASE_URL: process.env.DATABASE_URL,
      CORS_ORIGINS: process.env.CORS_ORIGINS,
      TOURAPI_KEY: process.env.TOURAPI_KEY,
      AUTH_TOKEN_SECRET: process.env.AUTH_TOKEN_SECRET || undefined,
      GEMINI_API_KEY: process.env.GEMINI_API_KEY || undefined,
      GEMINI_MODEL: process.env.GEMINI_MODEL || undefined,
      GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || undefined,
      GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || undefined,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const { fieldErrors } = z.flattenError(error);
      console.error('환경 변수 검증 실패:', fieldErrors);
    }
    process.exit(1);
  }
};

export const config = parseEnvironment();

export const isProduction = config.NODE_ENV === 'production';
export const isDevelopment = config.NODE_ENV === 'development';
export const isTest = config.NODE_ENV === 'test';

export const corsOrigins = config.CORS_ORIGINS.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
