import HeroSection from './hero-section';
import Navbar from './navbar';
import { ProblemSection } from './problem';
import { ProcessSection } from './process';
import { ServicesSection } from './services';
import { TestimonialSection } from './testimonials';
import { PortfolioSection } from './portfolio';
import { BenefitsSection } from './benefits';
import { FaqSection } from './faq';
import { FinalCtaSection } from './cta';
import { USPSection } from './ups';
import { Brand } from './brand';
import { Footer } from './footer';

export default function LandingHome() {
	return (
		<div>
			<Navbar />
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
