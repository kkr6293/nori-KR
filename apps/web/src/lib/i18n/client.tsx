'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { createT, type Lang } from './core';

const LangContext = createContext<Lang>('ko');

export function LangProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  // <html>은 쿠키를 읽기 전에 그려지므로 언어 표시는 여기에서 맞춘다.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangContext value={lang}>{children}</LangContext>;
}

export function useT() {
  const lang = useContext(LangContext);
  return useMemo(() => createT(lang), [lang]);
}
