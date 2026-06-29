import { LINKS } from '../config/site';
import xIcon from '../x.png';
import pfIcon from '../pf.png';
import dxIcon from '../dx.png';

export const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/token', label: 'Token' },
  { to: '/faq', label: 'FAQ' },
];

export const socialLinks = [
  { href: LINKS.twitter, label: 'X', image: xIcon },
  { href: LINKS.pumpFun, label: 'Pump.fun', image: pfIcon },
  { href: LINKS.dexscreener, label: 'Dexscreener', image: dxIcon },
];

export function handleConnectWallet() {
  alert(
    'Connect your Phantom / Solflare wallet here.\nIntegrate with @solana/wallet-adapter for production.',
  );
}
