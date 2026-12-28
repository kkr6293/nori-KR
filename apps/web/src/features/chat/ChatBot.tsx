'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CloseIcon } from '@/components/icons';
import { useT } from '@/lib/i18n/client';
import { askChat, type ChatAnswer } from './actions';
import { Cat } from './Cat';
import * as styles from './ChatBot.css';

const SUGGESTIONS = ['이번 주말 축제', '서울 맛집', '교통카드', '긴급 전화'];

// 고양이가 가끔 말풍선으로 거는 말(차례로 나온다)
const BUBBLES = [
  '나랑 같이 축제 보러 갈래…?',
  '눈 오는데… 나 혼자 두고 갈 거야?',
  '맛있는 거 먹으러 갈까? 너랑.',
  '궁금한 거 있어? 난 네가 궁금한데.',
  '춥지? 내 목도리 반 나눠 줄게.',
];
const FIRST_DELAY = 2000;
const SHOW_MS = 4500;
const HIDE_MS = 8000;

type Message = { from: 'me'; text: string } | ({ from: 'bot' } & ChatAnswer);

const GREETING: Message = {
  from: 'bot',
  text: '안녕하세요! 겨울 여행에서 궁금한 것을 물어보세요.',
};

// 화면 아래를 걸어 다니는 도우미. 누르면 대화창이 열린다. 로그인 화면에서는 숨긴다.
export function ChatBot() {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [text, setText] = useState('');
  const [pending, setPending] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [bubble, setBubble] = useState({ index: 0, visible: false });

  // 잠깐 보였다가 숨고, 다음에는 다음 말을 한다.
  useEffect(() => {
    const timer = window.setTimeout(
      () =>
        setBubble(({ index, visible }) => ({
          index: visible ? (index + 1) % BUBBLES.length : index,
          visible: !visible,
        })),
      bubble.visible ? SHOW_MS : bubble.index === 0 ? FIRST_DELAY : HIDE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [bubble]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, open]);

  if (pathname === '/login') return null;

  const ask = async (question: string) => {
    const value = question.trim();
    if (!value || pending) return;
    setText('');
    setPending(true);
    setMessages((list) => [...list, { from: 'me', text: value }]);
    let answer: ChatAnswer;
    try {
      answer = await askChat(value);
    } catch {
      answer = {
        text: t('지금은 찾을 수 없어요. 잠시 후 다시 물어봐 주세요.'),
      };
    }
    setMessages((list) => [...list, { from: 'bot', ...answer }]);
    setPending(false);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void ask(text);
  };

  return (
    <>
      <div className={`${styles.walker} ${open ? styles.paused : ''}`}>
        <button
          type="button"
          className={styles.character}
          onClick={() => setOpen((value) => !value)}
          aria-label={t('여행 도우미 열기')}
          aria-expanded={open}
        >
          {/* 걸음과 박자가 맞도록 항상 두고 보이기만 바꾼다. 대화창이 열려 있으면 숨긴다. */}
          <span
            className={[
              styles.speech,
              styles.speechStill,
              bubble.visible && !open ? styles.speechVisible : '',
            ].join(' ')}
            aria-hidden
          >
            {t(BUBBLES[bubble.index]!)}
          </span>
          <span className={styles.body}>
            <span className={styles.sprite}>
              <Cat />
            </span>
          </span>
        </button>
      </div>

      {open && (
        <section className={styles.panel} aria-label={t('여행 도우미')}>
          <header className={styles.head}>
            <h2 className={styles.title}>{t('여행 도우미')}</h2>
            <button
              type="button"
              className={styles.close}
              onClick={() => setOpen(false)}
              aria-label={t('닫기')}
            >
              <CloseIcon />
            </button>
          </header>

          <div ref={logRef} className={styles.log} aria-live="polite">
            {messages.map((message, i) =>
              message.from === 'me' ? (
                <p key={i} className={styles.mine}>
                  {message.text}
                </p>
              ) : (
                <div key={i} className={styles.bot}>
                  <p className={styles.botText}>
                    {message === GREETING ? t(message.text) : message.text}
                  </p>
                  {message.items?.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={styles.item}
                      onClick={() => setOpen(false)}
                    >
                      {item.imageUrl ? (
                        // oxlint-disable-next-line nextjs/no-img-element
                        <img
                          src={item.imageUrl}
                          alt=""
                          className={styles.thumb}
                        />
                      ) : (
                        <span className={styles.thumb} />
                      )}
                      <span className={styles.itemText}>
                        <span className={styles.itemTitle}>{item.title}</span>
                        <span className={styles.itemSub}>{item.sub}</span>
                      </span>
                    </Link>
                  ))}
                  {message.more && (
                    <Link
                      href={message.more.href}
                      className={styles.more}
                      onClick={() => setOpen(false)}
                    >
                      {message.more.label} →
                    </Link>
                  )}
                </div>
              ),
            )}
            {pending && <p className={styles.botText}>{t('찾고 있어요…')}</p>}
          </div>

          <div className={styles.suggestions}>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                className={styles.chip}
                onClick={() => void ask(t(s))}
                disabled={pending}
              >
                {t(s)}
              </button>
            ))}
          </div>

          <form className={styles.form} onSubmit={submit}>
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={100}
              placeholder={t('예: 부산 축제')}
              aria-label={t('질문')}
              className={styles.input}
            />
            <button type="submit" className={styles.send} disabled={pending}>
              {t('보내기')}
            </button>
          </form>
        </section>
      )}
    </>
  );
}
