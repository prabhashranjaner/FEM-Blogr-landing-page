import {
  ContentStyle,
  MobileIllustrationStyle,
  SectionStyle,
  SectionWrapperStyle,
} from "./MiniFeatureSection.style";

const MiniFeatureSection = () => {
  return (
    <SectionStyle>
      <SectionWrapperStyle>
        <MobileIllustrationStyle>
          <img
            alt="mobile illustration"
            src="/images/illustration-phones.svg"
          />
        </MobileIllustrationStyle>

        <ContentStyle>
          <h2>
            {" "}
            State of the Art <span>Infrastructure</span>
          </h2>
          <p>
            With reliability and speed in mind, worldwide data centers provide
            the backbone for ultra-fast connectivity. This ensures your site
            will load instantly, no matter where your readers are, keeping your
            site competitive.
          </p>
        </ContentStyle>
      </SectionWrapperStyle>
    </SectionStyle>
  );
};

export default MiniFeatureSection;
