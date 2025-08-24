import {Container} from "../../component/Container.ts";
import {FlexWrapper} from "../../component/FlexWrapper.ts";
import {DesktopMenu} from "./headerMenu/desktopMenu/DesktopMenu.tsx";
import {MobileMenu} from "./headerMenu/mobileMenu/MobileMenu.tsx";
import {S} from "./Header_Styles.ts"
import React, { useState, useEffect } from "react";
import {animateScroll as scroll} from "react-scroll";

export const Header: React.FC  = () => {
    const [width, setWidth] = useState(
        typeof window !== "undefined" ? window.innerWidth : 0
    );
    const breakpoint = 600;

    useEffect(() => {
        const handleWindowResize = () => setWidth(window.innerWidth);

        window.addEventListener("resize", handleWindowResize);
        return () => window.removeEventListener("resize", handleWindowResize);
    }, []);

    return (
        <S.Header>
            <Container>
                <FlexWrapper justify={'space-between'} align={'center'}>
                    <S.FaYandexInternational onClick={() => {scroll.scrollToTop()}}/>
                    {width < breakpoint ? <MobileMenu/>
                                        : <DesktopMenu/>}
                </FlexWrapper>
            </Container>
        </S.Header>
    );
};



