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
    left: 50%;
  }

  ${media.laptop} {
    left: 40%;
  }
`;
export const SectionWrapperStyle = styled(Wrapper)``;

export const ImageWrapperStyle = styled(ImageWrapperShared)`
  img {
    width: 100%;
    object-fit: contain;
  }
`;

export const ContentWrapperStyle = styled(ContentWrapperShared)`
  ${media.tablet} {
    margin-right: auto;
    padding-top: 10rem;
  }
`;
