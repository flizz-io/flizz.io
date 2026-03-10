export const pricingData = [
	{
		id: 'starter',
		name: 'Starter',
		monthlyPrice: 499,
		yearlyPrice: 374, // 25% off roughly
		description: 'Perfect for small teams looking to automate basic tasks.',
		features: [
			'2 Custom Workflows',
			'Up to 3 Integrations',
			'Email Support',
			'Basic Dashboard Access',
			'1 Revision Round',
			'Pause or cancel anytime'
		],
		isPopular: false
	},
	{
		id: 'growth',
		name: 'Growth',
		monthlyPrice: 1200,
		yearlyPrice: 900,
		description:
			'Ideal for growing businesses ready to automate key operations.',
		features: [
			'5-7 Custom Workflows',
			'Up to 8 Integrations',
			'Priority Email & Chat Support',
			'Advanced Analytics Dashboard',
			'Monthly Optimization',
			'Pause or cancel anytime'
		],
		isPopular: true
	},
	{
		id: 'enterprise',
		name: 'Enterprise',
		monthlyPrice: 2000,
		yearlyPrice: 1500,
		description:
			'Tailored solutions for companies with complex high-volume needs.',
		features: [
			'Unlimited Workflows',
			'Custom API Integration',
			'Dedicated Account Manager',
			'Onboarding & Team Training',
			'Real-Time Monitoring & Support',
			'Pause or cancel anytime'
		],
		isPopular: false
	}
];
