import Link from 'next/link';
import { Check, X } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing — ToolKit Pro',
  description: 'Choose the plan that works for you. Free tier available with no signup required.',
};

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for occasional use',
    features: [
      { text: 'All image tools', included: true },
      { text: 'Up to 3 files at once', included: true },
      { text: '5MB max file size', included: true },
      { text: 'Standard quality output', included: true },
      { text: 'Ads shown', included: true },
      { text: 'Batch processing', included: false },
      { text: 'API access', included: false },
      { text: 'Priority processing', included: false },
    ],
    cta: 'Start Free',
    ctaHref: '/compress',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$4.99',
    period: '/month',
    description: 'For regular users and creators',
    features: [
      { text: 'All image tools', included: true },
      { text: 'Up to 50 files at once', included: true },
      { text: '25MB max file size', included: true },
      { text: 'High quality output', included: true },
      { text: 'No ads', included: true },
      { text: 'Batch processing', included: true },
      { text: '1,000 API calls/month', included: true },
      { text: 'Priority processing', included: true },
    ],
    cta: 'Get Pro',
    ctaHref: '#',
    popular: true,
  },
  {
    name: 'Business',
    price: '$12.99',
    period: '/month',
    description: 'For teams and businesses',
    features: [
      { text: 'Everything in Pro', included: true },
      { text: 'Unlimited files at once', included: true },
      { text: '100MB max file size', included: true },
      { text: 'Original quality output', included: true },
      { text: 'No ads', included: true },
      { text: '10,000 API calls/month', included: true },
      { text: 'Team collaboration (5 seats)', included: true },
      { text: 'Dedicated support', included: true },
    ],
    cta: 'Get Business',
    ctaHref: '#',
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Simple, Transparent Pricing</h1>
        <p className="mt-4 text-lg text-gray-600">Start free. Upgrade when you need more.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div key={plan.name} className={`relative bg-white rounded-2xl border-2 ${plan.popular ? 'border-blue-600 shadow-xl' : 'border-gray-100'} p-8`}>
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full">
                Most Popular
              </div>
            )}
            <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
              <span className="text-gray-500">{plan.period}</span>
            </div>
            <p className="mt-2 text-sm text-gray-500">{plan.description}</p>

            <ul className="mt-8 space-y-3">
              {plan.features.map((f) => (
                <li key={f.text} className="flex items-center gap-3">
                  {f.included ? (
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                  )}
                  <span className={f.included ? 'text-gray-700' : 'text-gray-400'}>{f.text}</span>
                </li>
              ))}
            </ul>

            <Link href={plan.ctaHref} className={`block mt-8 text-center py-3 px-6 rounded-xl font-semibold transition-colors ${plan.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}>
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-20 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            { q: 'Can I cancel anytime?', a: 'Yes, you can cancel your subscription at any time. No questions asked.' },
            { q: 'Do you offer refunds?', a: 'We offer a 7-day money-back guarantee for all paid plans.' },
            { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, debit cards, and PayPal through Stripe.' },
            { q: 'Is there a free trial?', a: 'The free tier is available forever with no trial needed. Upgrade when you need more features.' },
          ].map(faq => (
            <div key={faq.q} className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900">{faq.q}</h3>
              <p className="mt-2 text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
