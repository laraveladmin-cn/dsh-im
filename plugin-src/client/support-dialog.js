import * as React from 'react';
import { createPortal } from 'react-dom';
import { h } from './i18n.js';

/** The repository this build is published from. */
export const PROJECT_REPO = 'https://github.com/laraveladmin-cn/dsh-im';
/** The npm package readers can install instead of the checkout. */
export const PROJECT_NPM = '@laraveladmin/dsh-im';
export const PROJECT_NPM_URL = `https://www.npmjs.com/package/${PROJECT_NPM}`;

/**
 * Donation channels, held as external URLs so no payment image ships in the
 * package and each channel can be replaced without a rebuild.
 */
export const SUPPORT_CHANNELS = Object.freeze([
  { id: 'alipay', image: 'https://www.laraveladmin.cn/dist/img/alipay.jpg' },
  { id: 'wechat', image: 'https://www.laraveladmin.cn/dist/img/wxpay-2026.jpg' },
]);

const HEART_PATH = 'M12 20.7 4.6 13.4a5.1 5.1 0 0 1 0-7.2 5.1 5.1 0 0 1 7.2 0l.2.2.2-.2a5.1 5.1 0 0 1 7.2 0 5.1 5.1 0 0 1 0 7.2Z';

function SupportDialog({ version, onClose }) {
  const id = React.useId();
  const dialogRef = React.useRef(null);
  const [channelId, setChannelId] = React.useState(SUPPORT_CHANNELS[0].id);
  const [zoom, setZoom] = React.useState(null);
  const [broken, setBroken] = React.useState({});

  React.useEffect(() => {
    const previous = globalThis.document?.activeElement;
    dialogRef.current?.showModal?.();
    return () => { if (previous?.isConnected) previous.focus?.(); };
  }, []);

  const active = SUPPORT_CHANNELS.find((item) => item.id === channelId) ?? SUPPORT_CHANNELS[0];

  const qr = broken[active.id] === true
    ? h('a', {
      className: 'dim-supportQrFallback',
      href: active.image,
      target: '_blank',
      rel: 'noopener noreferrer',
    }, '捐赠二维码加载失败，点击在新窗口打开')
    : h('button', {
      type: 'button',
      className: 'dim-supportQrButton',
      title: '点击放大',
      'aria-label': '点击放大',
      onClick: (event) => {
        event.stopPropagation();
        setZoom({ src: active.image });
      },
    }, h('img', {
      className: 'dim-supportQr',
      src: active.image,
      alt: '捐赠二维码',
      width: 148,
      height: 148,
      onError: () => setBroken((previous) => ({ ...previous, [active.id]: true })),
    }));

  const content = h('dialog', {
    ref: dialogRef,
    className: 'dim-supportDialog',
    'aria-labelledby': `${id}-title`,
    onCancel: (event) => {
      event.preventDefault();
      if (zoom !== null) setZoom(null);
      else onClose();
    },
    onClick: (event) => { if (event.target === dialogRef.current) onClose(); },
  },
  h('div', { className: 'dim-supportHeader' },
    h('h3', { id: `${id}-title` }, '支持 DSH-IM'),
    h('button', {
      type: 'button',
      className: 'dim-supportClose',
      'aria-label': '关闭支持',
      onClick: onClose,
    }, '\u00d7')),
  h('p', { className: 'dim-supportIntro' },
    '这是 DSH-IM 插件，用于把 IM 机器人接入 DeepSeek Harness。'),
  h('section', { className: 'dim-supportSection' },
    h('div', { className: 'dim-supportSectionTitle' }, '项目'),
    h('div', { className: 'dim-supportRow' },
      h('span', { className: 'dim-supportLabel' }, '版本'),
      h('span', { className: 'dim-supportValue' }, `v${version}`)),
    h('div', { className: 'dim-supportRow' },
      h('span', { className: 'dim-supportLabel' }, '仓库'),
      h('a', {
        className: 'dim-supportLink',
        href: PROJECT_REPO,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, 'GitHub')),
    h('div', { className: 'dim-supportRow' },
      h('span', { className: 'dim-supportLabel' }, 'npm 包'),
      h('a', {
        className: 'dim-supportLink',
        href: PROJECT_NPM_URL,
        target: '_blank',
        rel: 'noopener noreferrer',
      }, PROJECT_NPM))),
  h('section', { className: 'dim-supportSection' },
    h('div', { className: 'dim-supportSectionTitle' }, '捐赠'),
    h('p', { className: 'dim-supportNote' },
      '如果 DSH-IM 对你有帮助，可以请作者喝杯咖啡。捐赠完全自愿，不影响功能、许可与更新。'),
    h('div', { className: 'dim-supportTabs' }, SUPPORT_CHANNELS.map((item) => h('button', {
      key: item.id,
      type: 'button',
      className: item.id === active.id ? 'dim-supportTab dim-supportTabActive' : 'dim-supportTab',
      'aria-pressed': item.id === active.id,
      onClick: (event) => {
        event.stopPropagation();
        setChannelId(item.id);
      },
    }, item.id === 'alipay' ? '支付宝' : '微信支付'))),
    qr),
  zoom === null ? null : h('div', {
    className: 'dim-supportZoom',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-label': '捐赠二维码',
    onClick: () => setZoom(null),
  },
  h('img', {
    className: 'dim-supportZoomImage',
    src: zoom.src,
    alt: '捐赠二维码',
    onClick: (event) => event.stopPropagation(),
  }),
  h('div', { className: 'dim-supportZoomBar', onClick: (event) => event.stopPropagation() },
    h('button', {
      type: 'button',
      className: 'dim-supportZoomButton',
      onClick: () => setZoom(null),
    }, '关闭'),
    h('a', {
      className: 'dim-supportZoomButton',
      href: zoom.src,
      target: '_blank',
      rel: 'noopener noreferrer',
    }, '打开原图'))));

  return globalThis.document?.body ? createPortal(content, document.body) : content;
}

/** Header entry: a heart button that opens the support dialog. */
export function SupportEntry({ version }) {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  return h('span', { className: 'dim-supportAction' },
    h('button', {
      type: 'button',
      className: 'dim-supportButton',
      'aria-label': '支持 DSH-IM',
      'aria-describedby': id,
      onClick: () => setOpen(true),
    }, h('svg', {
      width: 17,
      height: 17,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      focusable: 'false',
      'aria-hidden': 'true',
    }, h('path', { d: HEART_PATH }))),
    h('span', { id, className: 'dim-supportTooltip', role: 'tooltip' }, '支持'),
    open ? h(SupportDialog, { version, onClose: () => setOpen(false) }) : null);
}
