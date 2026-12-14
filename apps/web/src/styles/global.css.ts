import { globalStyle } from '@vanilla-extract/css';
import { vars } from './tokens.css';

globalStyle('*, *::before, *::after', { boxSizing: 'border-box' });

globalStyle('html', { WebkitTextSizeAdjust: '100%' });

globalStyle('body', {
  margin: 0,
  background: vars.color.bg,
  color: vars.color.text,
  fontFamily: vars.font.body,
  lineHeight: 1.5,
});

globalStyle('a', { color: 'inherit', textDecoration: 'none' });
globalStyle('img', { maxWidth: '100%', display: 'block' });
globalStyle('h1, h2, h3, p', { margin: 0 });
