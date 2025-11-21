import { Content, SubHeading } from "../../styles/shared";
import {
  ContentWrapperStyle,
  DeesktopImageWrapperStyle,
  ImageWrapperStyle,
  SectionStyle,
  SectionWrapperStyle,
} from "./AboutSection.style";

const AboutSection = () => {
  return (
    <SectionStyle>
      <DeesktopImageWrapperStyle>
        <img
          alt="editor illustration"
          src="images/illustration-editor-desktop.svg"
        />
      </DeesktopImageWrapperStyle>
      <SectionWrapperStyle>
        <h2>Designed for the future</h2>

        <ImageWrapperStyle>
          <img
            alt="editor illustration"
            src="images/illustration-editor-mobile.svg"
          />
        </ImageWrapperStyle>
        <ContentWrapperStyle>
          <Content>
            <SubHeading>
              Introducing an <span>extensible editor</span>{" "}
            </SubHeading>
            <p>
              {" "}
              Blogr features an exceedingly intuitive interface which lets you
              focus on one thing: creating content. The editor supports
              management of multiple blogs and allows easy manipulation of
              embeds such as images, videos, and Markdown. Extensibility with
              plugins and themes provide easy ways to add functionality or
              change the looks of a blog.
            </p>
          </Content>

          <Content>
            <SubHeading>
              Robust content <span>management</span>
            </SubHeading>
            <p>
              {" "}
              Flexible content management enables users to easily move through
              posts. Increase the usability of your blog by adding customized
              categories, sections, format, or flow. With this functionality,
              you’re in full control.
            </p>
          </Content>
        </ContentWrapperStyle>
      </SectionWrapperStyle>
    </SectionStyle>
  );
};

export default AboutSection;
