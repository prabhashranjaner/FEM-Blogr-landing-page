import styled from "styled-components";
import media from "../../styles/media";

export const ListElStyle = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 3rem;

  ${media.tablet} {
    flex-direction: row;
    gap: 1.6rem;
  }
`;
