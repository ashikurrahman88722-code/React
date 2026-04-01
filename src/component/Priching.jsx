import React from 'react';

const PricingSection = () => {
  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for getting started',
      price: '$0',
      features: ['Access to 10 free tools', 'Basic templates', 'Community support', '1 project per month'],
      buttonText: 'Get Started Free',
      isPopular: false,
    },
    {
      name: 'Pro',
      description: 'Best for professionals',
      price: '$29',
      features: ['Access to all premium tools', 'Unlimited templates', 'Priority support', 'Unlimited projects', 'Cloud sync', 'Advanced analytics'],
      buttonText: 'Start Pro Trial',
      isPopular: true,
    },
    {
      name: 'Enterprise',
      description: 'For teams and businesses',
      price: '$99',
      features: ['Everything in Pro', 'Team collaboration', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'Custom branding'],
      buttonText: 'Contact Sales',
      isPopular: false,
    },
  ];

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-500">Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 border transition-all duration-300 ${
                plan.isPopular 
                ? 'bg-purple-600 text-white border-purple-600 shadow-2xl scale-105 z-10' 
                : 'bg-white text-slate-800 border-gray-100 shadow-sm hover:shadow-md'
              }`}
            >
              {/* Most Popular Badge */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full border border-yellow-200">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.isPopular ? 'text-purple-100' : 'text-gray-500'}`}>
                {plan.description}
              </p>

              <div className="mb-8">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className={`text-lg ${plan.isPopular ? 'text-purple-200' : 'text-gray-400'}`}>/Month</span>
              </div>

              {/* Feature List */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <svg
                      className={`w-5 h-5 shrink-0 ${plan.isPopular ? 'text-purple-200' : 'text-green-500'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                className={`w-full py-4 rounded-full font-bold transition-colors ${
                  plan.isPopular
                    ? 'bg-white text-purple-600 hover:bg-gray-50'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;