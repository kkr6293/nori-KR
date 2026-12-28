import { EN } from './en';

// 화면 언어. 헤더의 KR/EN으로 고르고 쿠키에 기억한다. 기본은 한국어.
export type Lang = 'ko' | 'en';
export const LANG_COOKIE = 'nori_lang';
export const toLang = (value: string | undefined): Lang =>
  value === 'en' ? 'en' : 'ko';

// t('한국어 문구'): 영어 화면이면 사전(en.ts)의 영어를 돌려준다. 사전에 없으면 한국어 그대로.
// {이름} 자리는 vars로 채운다. 한국어는 같은데 영어가 갈리면 '종료#end'처럼 # 뒤에 구분을 붙인다.
export type T = ((
  ko: string,
  vars?: Record<string, string | number>,
) => string) & {
  lang: Lang;
};

export function createT(lang: Lang): T {
  const translate = (ko: string, vars?: Record<string, string | number>) => {
    const korean = ko.split('#')[0]!;
    const text = lang === 'en' ? (EN[ko] ?? EN[korean] ?? korean) : korean;
    return vars
      ? text.replace(/\{(\w+)\}/g, (all, name) => String(vars[name] ?? all))
      : text;
  };
  return Object.assign(translate, { lang });
}
