import { Content, SubHeading } from "../../styles/shared";
import {
  ContentWrapperStyle,
  DeesktopImageWrapperStyle,
  ImageWrapperStyle,
  SectionStyle,
  SectionWrapperStyle,
} from "./FeatureSection.style";

const FeatureSection = () => {
  return (
    <SectionStyle>
      <DeesktopImageWrapperStyle>
        <img
          alt="editor illustration"
          src="images/illustration-laptop-desktop.svg"
        />
      </DeesktopImageWrapperStyle>
      <SectionWrapperStyle>
        <ImageWrapperStyle>
          <img
            alt="editor illustration"
            src="/images/illustration-laptop-mobile.svg"
          />
        </ImageWrapperStyle>
        <ContentWrapperStyle>
          <Content>
            <SubHeading>Free, open, simple</SubHeading>
            <p>
              Blogr is a free and open source application backed by a large
              community of helpful developers. It supports features such as code
              syntax highlighting, RSS feeds, social media integration,
              third-party commenting tools, and works seamlessly with Google
              Analytics. The architecture is clean and is relatively easy to
              learn.
            </p>
          </Content>

          <Content>
            <SubHeading>Powerful tooling</SubHeading>
            <p>
              Batteries included. We built a simple and straightforward CLI tool
              that makes customization and deployment a breeze, but capable of
              producing even the most complicated sites.
            </p>
          </Content>
        </ContentWrapperStyle>
      </SectionWrapperStyle>
    </SectionStyle>
  );
};

export default FeatureSection;
