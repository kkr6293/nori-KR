import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const wrap = style({ position: 'relative' });

export const avatar = style({
  width: 28,
  height: 28,
  borderRadius: '50%',
  objectFit: 'cover',
  background: vars.color.surfaceMuted,
});

export const avatarFallback = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 28,
  height: 28,
  borderRadius: '50%',
  background: vars.color.primary,
  color: vars.color.primaryText,
  fontSize: 14,
  fontWeight: 700,
});

// 헤더 글자색(투명 헤더에서는 흰색)과 상관없이 항상 흰 카드에 어두운 글자로 보여 준다.
export const panel = style({
  position: 'absolute',
  top: 'calc(100% + 8px)',
  right: 0,
  zIndex: 30,
  width: 'min(300px, calc(100vw - 32px))',
  padding: vars.space.md,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
  background: vars.color.surface,
  color: vars.color.text,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  boxShadow: '0 8px 28px rgba(0, 0, 0, 0.16)',
  textAlign: 'left',
});

export const panelTitle = style({ margin: 0, fontSize: 16, fontWeight: 700 });

export const profile = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  minWidth: 0,
});

export const name = style({
  fontWeight: 700,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const notice = style({
  margin: 0,
  fontSize: 14,
  lineHeight: 1.5,
  color: vars.color.textMuted,
});

export const error = style({
  margin: 0,
  fontSize: 14,
  color: vars.color.danger,
});

export const actions = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
});

export const danger = style({ color: vars.color.danger });

export const confirmRow = style({ display: 'flex', gap: vars.space.sm });

export const grow = style({ flex: 1 });
