import Logo from "../../components/Logo/Logo";
import {
  FlexItemStyle,
  FooterElStyle,
  FooterWraperStyle,
} from "./Footer.style";

const Footer = () => {
  return (
    <FooterElStyle>
      <FooterWraperStyle>
        <Logo />
        <FlexItemStyle>
          <h4>Product</h4>
          <ul>
            <li>Overview</li>
            <li>Pricing</li>
            <li>Marketplace</li>
            <li>Features</li>
            <li>Integrations</li>
          </ul>
        </FlexItemStyle>

        <FlexItemStyle>
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Team</li>
            <li>Blog</li>
            <li>Careers</li>
          </ul>
        </FlexItemStyle>

        <FlexItemStyle>
          <h4>Connect</h4>
          <ul>
            <li>Contact</li>
            <li>Newsletter</li>
            <li>LinkedIn</li>
          </ul>
        </FlexItemStyle>
      </FooterWraperStyle>
    </FooterElStyle>
  );
};

export default Footer;
