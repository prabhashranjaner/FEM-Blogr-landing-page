import AccountMenu from "../../components/AccountMenu/AccountMenu";
import NavList from "../../components/NavList/NavList";
import {
  AccountOptionsStyle,
  NavElStyle,
  WrapperStyle,
} from "./MobileNavigation.style";

const MobileNavigation = ({ isMenuActive }: { isMenuActive: boolean }) => {
  return (
    <WrapperStyle className={isMenuActive ? "active" : ""}>
      <NavElStyle>
        <NavList />
      </NavElStyle>
      <AccountOptionsStyle>
        <AccountMenu />
      </AccountOptionsStyle>
    </WrapperStyle>
  );
};

export default MobileNavigation;
