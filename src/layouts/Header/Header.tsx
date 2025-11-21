import { useState } from "react";
import {
  AccountOptionsStyle,
  DesktopNavigationStyle,
  HamburgerWrapperStyle,
  HeaderElStyle,
  HeaderWrapperStyle,
  LeftSideStyle,
  RightSideStyle,
} from "./Header.style";
import Logo from "../../components/Logo/Logo";
import NavList from "../../components/NavList/NavList";
import AccountMenu from "../../components/AccountMenu/AccountMenu";
import MobileNavigation from "../MobileNavigation/MobileNavigation";

const Header = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [background, setBackground] = useState(false);

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      const scrollY = window.pageYOffset;
      if (scrollY > 200) {
        setBackground(true);
      } else {
        setBackground(false);
      }
    });
  }

  return (
    <HeaderElStyle className={background ? "active" : ""}>
      <HeaderWrapperStyle>
        <MobileNavigation isMenuActive={isMenuActive} />
        <LeftSideStyle>
          <Logo />

          <DesktopNavigationStyle>
            <NavList />
          </DesktopNavigationStyle>
        </LeftSideStyle>

        <RightSideStyle>
          <AccountOptionsStyle>
            <AccountMenu />
          </AccountOptionsStyle>
          <HamburgerWrapperStyle>
            {isMenuActive ? (
              <img
                alt="close"
                src="/images/icon-close.svg"
                onClick={() => setIsMenuActive(false)}
              />
            ) : (
              <img
                alt="hamburger"
                src="/images/icon-hamburger.svg"
                onClick={() => setIsMenuActive(true)}
              />
            )}
          </HamburgerWrapperStyle>
        </RightSideStyle>
      </HeaderWrapperStyle>
    </HeaderElStyle>
  );
};

export default Header;
