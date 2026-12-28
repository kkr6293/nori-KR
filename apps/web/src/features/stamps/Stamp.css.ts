import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 버튼 아래로 30px 띄우고 구분선을 둔다(소개 글이 없어도 선이 보이게 여기에 둔다).
export const slot = style({
  marginTop: 14,
  paddingBottom: 30,
  borderBottom: `1px solid ${vars.color.divider}`,
});

export const button = style({
  display: 'block',
  width: '100%',
  boxSizing: 'border-box',
  padding: '14px 20px',
  border: 0,
  borderRadius: 12,
  background: '#191f28',
  color: '#ffffff',
  fontSize: 15,
  fontWeight: 700,
  textAlign: 'center',
  textDecoration: 'none',
  cursor: 'pointer',
  selectors: { '&:disabled': { opacity: 0.6, cursor: 'default' } },
});

export const hint = style({
  margin: `${vars.space.sm} 0 0`,
  fontSize: 12,
  color: '#6b7684',
});

export const error = style([hint, { color: '#d92d20', fontWeight: 600 }]);

export const collected = style({
  margin: 0,
  padding: '14px 16px',
  border: `1px solid ${vars.color.divider}`,
  borderRadius: 12,
  fontSize: 14,
  fontWeight: 700,
});
