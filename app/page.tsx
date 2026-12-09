import {
  Automation,
  Contact,
  Experience,
  Hero,
  HowIWork,
  MoreWork,
  SelectedWork,
  StackMarquee,
  Testimonials,
} from '@/components/home/Sections';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StackMarquee />
      <SelectedWork />
      <Automation />
      <MoreWork />
      <HowIWork />
      <Experience />
      <Testimonials />
      <Contact />
    </>
  );
}
