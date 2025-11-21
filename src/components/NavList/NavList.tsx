import { useRef } from "react";
import { ListElStyle } from "./NavList.styles";
import NavItem from "../NavItem/NavItem";
import ProductList from "../SubMenu/ProductList";
import CompanyList from "../SubMenu/CompanyList";
import ConnectList from "../SubMenu/ConnectList";

const NavList = () => {
  const productRef = useRef<HTMLInputElement | null>(null);
  const companyRef = useRef<HTMLInputElement | null>(null);
  const connectRef = useRef<HTMLInputElement | null>(null);
  return (
    <ListElStyle>
      <NavItem label="Product" customRef={productRef}>
        <ProductList />
      </NavItem>
      <NavItem label="Company" customRef={companyRef}>
        <CompanyList />
      </NavItem>
      <NavItem label="Connect" customRef={connectRef}>
        <ConnectList />
      </NavItem>
    </ListElStyle>
  );
};

export default NavList;
