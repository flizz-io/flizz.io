import {
	USPSection,
	Brand,
	ProblemSection,
	ProcessSection,
	ServicesSection,
	PortfolioSection,
	BenefitsSection,
	TestimonialSection,
	FaqSection,
	FinalCtaSection,
	HeroSection
} from './section';

export function LandingHome() {
	return (
		<div>
			<HeroSection />
			<USPSection />
			<Brand />
			<ProblemSection />
			<ProcessSection />
			<ServicesSection />
			<PortfolioSection />
			<BenefitsSection />
			<TestimonialSection />
			{/* <PricingSection/> */}
			<FaqSection />
			<FinalCtaSection />
		</div>
	);
}
