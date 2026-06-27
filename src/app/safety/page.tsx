import type { Metadata } from 'next';
import SecurityGuide from '../../components/SecurityGuide';

export const metadata: Metadata = {
  title: '100% Safe Account Transfer Protocol | DomiNations Secure',
  description: 'Learn how to buy and sell DomiNations strategy accounts safely. Review our 5-step escrow decoupling checklist, identify common trading scams, and test your anti-scam awareness.',
  keywords: 'sell dominations accounts safely, buy dominations accounts, direct game trade, escrow check, g2g escape middleman, epicnpc safe trade, big huge games trading support',
};

export default function SafetyPage() {
  return <SecurityGuide />;
}
