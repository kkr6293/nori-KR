import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const page = style({
  maxWidth: 800,
  margin: '0 auto',
  padding: `${vars.space.md} ${vars.space.md} ${vars.space.xl}`,
});

export const back = style({
  display: 'inline-block',
  marginBottom: vars.space.md,
  color: vars.color.textMuted,
  fontSize: 14,
  fontWeight: 600,
});

export const hero = style({
  borderRadius: vars.radius.md,
  overflow: 'hidden',
  background: vars.color.endedBg,
  aspectRatio: '16 / 10',
});

export const heroImage = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const heroEmpty = style({
  height: '100%',
  display: 'grid',
  placeItems: 'center',
  color: vars.color.textMuted,
});

export const head = style({ marginTop: vars.space.lg });

export const title = style({
  fontSize: 30,
  fontWeight: 800,
  letterSpacing: '-0.02em',
  lineHeight: 1.25,
});

export const subtitle = style({
  color: vars.color.textMuted,
  marginTop: vars.space.xs,
});

export const info = style({
  display: 'grid',
  gridTemplateColumns: '110px 1fr',
  gap: `${vars.space.sm} ${vars.space.md}`,
  margin: `${vars.space.lg} 0`,
  padding: vars.space.md,
  background: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
});

export const label = style({
  color: vars.color.textMuted,
  fontWeight: 600,
  fontSize: 14,
});

export const section = style({ marginTop: vars.space.lg });

export const sectionTitle = style({
  fontSize: 20,
  fontWeight: 700,
  marginBottom: vars.space.sm,
});

export const text = style({ whiteSpace: 'pre-line', lineHeight: 1.7 });

export const link = style({
  color: vars.color.primary,
  fontWeight: 600,
  textDecoration: 'underline',
});

export const missing = style({
  padding: `${vars.space.xl} 0`,
  textAlign: 'center',
  color: vars.color.textMuted,
});

export const map = style({
  display: 'block',
  width: '100%',
  height: '260px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  background: vars.color.surface,
});

export const mapLinks = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: vars.space.md,
  marginTop: vars.space.sm,
  fontSize: '0.8125rem',
});

export const credit = style({ color: vars.color.textMuted });
