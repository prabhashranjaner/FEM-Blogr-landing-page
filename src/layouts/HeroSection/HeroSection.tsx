import {
  ButtonsStyle,
  HeadingStyle,
  ParagraphStyle,
  PrimaryCTAStyle,
  SecondaryCTAStyle,
  SectionStyle,
} from "./HeroSection.style";

const HeroSection = () => {
  return (
    <SectionStyle>
      <HeadingStyle>
        A modern <span>publishing platform</span>
      </HeadingStyle>
      <ParagraphStyle>
        Grow your audience and build your online brand
      </ParagraphStyle>
      <ButtonsStyle>
        <PrimaryCTAStyle>Start for Free</PrimaryCTAStyle>
        <SecondaryCTAStyle>Learn More</SecondaryCTAStyle>
      </ButtonsStyle>
    </SectionStyle>
  );
};

export default HeroSection;
