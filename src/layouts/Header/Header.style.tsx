import styled from "styled-components";
import { Wrapper } from "../../styles/shared";
import media from "../../styles/media";

export const HeaderElStyle = styled.header`
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 500;
  transition: 0.7s;

  &.active {
    background-color: var(--col-footer-bg);
  }
`;

export const HeaderWrapperStyle = styled(Wrapper)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--height-header);
`;

export const LeftSideStyle = styled.div`
  display: flex;
  align-items: center;
  gap: 4rem;

  ${media.laptop} {
    gap: 6rem;
  }
`;

export const RightSideStyle = styled.div``;

export const DesktopNavigationStyle = styled.nav`
  display: none;
  ${media.tablet} {
    display: block;
  }
`;

export const HamburgerWrapperStyle = styled.div`
  cursor: pointer;
  ${media.tablet} {
    display: none;
  }
`;

export const AccountOptionsStyle = styled.div`
  display: none;
  align-items: center;
  gap: 4rem;

  ${media.tablet} {
    display: flex;
  }

  ${media.laptop} {
    gap: 5rem;
  }
`;
