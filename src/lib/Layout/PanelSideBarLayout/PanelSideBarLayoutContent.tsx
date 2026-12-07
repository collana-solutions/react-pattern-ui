import classNames from "classnames";
import { CSSProperties, PropsWithChildren, ReactNode, RefObject } from "react";

interface PanelSideBarLayoutContentProps extends PropsWithChildren {
  footer?: ReactNode;
  footerWrapperClassName?: string;
  isIconShownOnSidebarCollapse: boolean;
  excludeSibebarMenu: boolean;
  mainContentBodyRef?: RefObject<HTMLElement | null>;
  mainContentBodyStyle?: CSSProperties;
}

export const PanelSideBarLayoutContent = (props: PanelSideBarLayoutContentProps) => {
  const {
    children,
    footer,
    isIconShownOnSidebarCollapse,
    excludeSibebarMenu,
    mainContentBodyRef,
    mainContentBodyStyle,
    footerWrapperClassName = "mx-4",
  } = props;

  return (
    <section
      ref={mainContentBodyRef}
      id="main-content-body"
      style={mainContentBodyStyle}
      className={classNames("content", { "show-icons": isIconShownOnSidebarCollapse }, { "exclude-sidebar-menu": excludeSibebarMenu })}
    >
      <main className="container-fluid">{children}</main>
      <footer hidden={!footer} className="py-4 bg-light mt-auto">
        <div className={footerWrapperClassName}>
          <div className="layout-sidenav__footer">{footer}</div>
        </div>
      </footer>
    </section>
  );
};
