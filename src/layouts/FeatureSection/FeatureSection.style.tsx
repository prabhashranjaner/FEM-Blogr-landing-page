import styled from "styled-components";
import {
  ContentWrapperShared,
  DeesktopImageWrapperShared,
  ImageWrapperShared,
  SectionShared,
  Wrapper,
} from "../../styles/shared";
import media from "../../styles/media";

export const SectionStyle = styled(SectionShared)``;
export const DeesktopImageWrapperStyle = styled(DeesktopImageWrapperShared)`
  ${media.tablet} {
    right: 50%;
  }

  ${media.laptop} {
    right: 40%;
  }
`;
export const SectionWrapperStyle = styled(Wrapper)``;

export const ImageWrapperStyle = styled(ImageWrapperShared)`
  ${media.mobile} {
    margin-block: 0 5rem;
  }
`;

export const ContentWrapperStyle = styled(ContentWrapperShared)`
  ${media.tablet} {
    margin-left: auto;
    padding-top: 10rem;
  }
`;
