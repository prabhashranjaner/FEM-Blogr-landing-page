import styled from "styled-components";
import { Wrapper } from "../../styles/shared";
import media from "../../styles/media";

export const FooterElStyle = styled.footer`
  position: relative;

  background-color: var(--col-footer-bg);
  border-top-right-radius: 12rem;
`;

export const FooterWraperStyle = styled(Wrapper)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6rem;
  padding: 8rem 6rem;

  ${media.tablet} {
    flex-direction: row;
    justify-content: space-around;
    align-items: flex-start;
  }
`;

export const FlexItemStyle = styled.div`
  h4 {
    color: var(--col-light);
    font-size: 1.8em;
    font-weight: 700;
    margin-bottom: 2rem;
  }
  ul {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;

    ${media.tablet} {
      align-items: flex-start;
    }
  }

  li {
    font-size: 1.6rem;
    color: var(--col-gray);
    font-weight: 700;
    cursor: pointer;

    &:hover {
      color: var(--col-light);
    }
  }
`;
