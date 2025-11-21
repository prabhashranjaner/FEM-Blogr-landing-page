import styled from "styled-components";
import media from "../../styles/media";
import { Button } from "../../styles/shared";

export const SectionStyle = styled.section`
  background-image: url(/images/bg-pattern-intro-mobile.svg), var(--grad-red-sm);
  background-position: 34% 32%, center;
  background-repeat: no-repeat;
  min-height: 70vh;
  border-bottom-left-radius: 12rem;
  padding-inline: 2.4rem;
  text-align: center;
  color: var(--col-light);
  padding-top: 18rem;

  ${media.tablet} {
    background-image: url(/images/bg-pattern-intro-desktop.svg), var(--grad-red);

    padding-top: 16rem;
  }

  ${media.laptop} {
    min-height: 60vh;
    /* background-size: 150%, auto; */
    background-position: center;
  }
`;

export const HeadingStyle = styled.h1`
  font-size: 3.2rem;
  line-height: 1.4;
  color: var(--col-light);

  span {
    display: block;
  }

  ${media.tablet} {
    font-size: 5.6rem;
  }

  ${media.laptop} {
    span {
      display: inline;
    }
  }
`;

export const ParagraphStyle = styled.p`
  margin-top: 2rem;
  font-size: 1.6rem;
  color: var(--col-light);

  ${media.tablet} {
    font-size: 2rem;
  }

  ${media.laptop} {
    font-size: 2.4rem;
  }
`;

export const ButtonsStyle = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  margin-top: 5rem;

  ${media.tablet} {
    gap: 2rem;
  }

  ${media.tablet} {
    gap: 2.4rem;
  }
`;

export const PrimaryCTAStyle = styled(Button)`
  background-color: var(--col-light);
  color: var(--col-primary);

  &:hover {
    background-color: var(--col-primary-light);
    color: var(--col-light);
    border-color: var(--col-primary-light);
  }
`;

export const SecondaryCTAStyle = styled(Button)`
  color: var(--col-light);
  background-color: transparent;

  &:hover {
    background-color: var(--col-light);
    color: var(--col-primary);
  }
`;
