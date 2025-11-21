import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { ItemElStyle, LabelStyle, SubMenuStyle } from "./NavItem.style";

const NavItem = ({
  children,
  label,
  customRef,
}: {
  children: ReactNode;
  label: string;
  customRef: RefObject<HTMLInputElement | null>;
}) => {
  const [isDropdownActive, setIsDropdownActive] = useState(false);

  useEffect(() => {
    const handleMousedown = (e: MouseEvent) => {
      if (
        customRef.current &&
        !customRef.current.contains(e.target as HTMLElement)
      ) {
        setIsDropdownActive(false);
      }
    };

    document.addEventListener("mousedown", handleMousedown);

    return () => document.removeEventListener("mousedown", handleMousedown);
  }, [customRef]);

  return (
    <ItemElStyle>
      <LabelStyle
        ref={customRef}
        onClick={() => setIsDropdownActive(!isDropdownActive)}
        className={isDropdownActive ? "active" : ""}
      >
        {label}
      </LabelStyle>
      {isDropdownActive && <SubMenuStyle>{children}</SubMenuStyle>}
    </ItemElStyle>
  );
};

export default NavItem;
