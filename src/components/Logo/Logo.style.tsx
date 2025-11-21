import styled from "styled-components";
import media from "../../styles/media";

export const LogoWrapperStyle = styled.div`
  position: relative;
  height: 2.5rem;
  width: 80px;

  img {
    width: 100%;
    object-fit: contain;
  }

  ${media.tablet} {
    height: 3.6rem;
  }

  ${media.laptop} {
    height: 4rem;
    width: 100px;
  }
`;
