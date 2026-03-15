import { HeroSection } from './section';
import { LandingNavbar } from './navbar';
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
	Footer
} from './section';

export function LandingHome() {
	return (
		<div>
			<LandingNavbar />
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
			<Footer />
		</div>
	);
}
