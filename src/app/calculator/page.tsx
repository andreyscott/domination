import type { Metadata } from 'next';
import AppraisalCalculator from '../../components/AppraisalCalculator';

export const metadata: Metadata = {
  title: 'DomiNations Account Worth Calculator | Price Valuator Tool',
  description: 'Evaluate the direct market worth of any DomiNations account. Value parameters based on civilization age, structure levels, museum legendary artifacts, and crown reserves.',
  keywords: 'dominations account value calculator, evaluate strategy accounts, space age price check, buy crowns value estimator, mobile gaming appraisal, free valuate script',
};

export default function CalculatorPage() {
  return <AppraisalCalculator />;
}
