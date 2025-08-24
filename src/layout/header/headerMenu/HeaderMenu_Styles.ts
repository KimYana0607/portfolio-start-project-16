import styled, {css} from "styled-components";
import {theme} from "../../styles/Theme.ts";
import {FlexWrapper} from "../../../component/FlexWrapper.ts";
import {Link} from "react-scroll";


// Menu
const Menu = styled.ul`
    display: flex;
    align-items: center;
    gap: 30px;

    @media ${theme.media.mobile} {
        flex-direction: column;
        align-items: flex-start;
    }
`

const MenuItem = styled.li`
    display: flex;
    position: relative;
    justify-content: start;
    color: #111111;

    @media ${theme.media.mobile} {
        padding-bottom: 10px;
        border-bottom: 1px solid #828282;
        width: 100%;
    }
`

const NavLink = styled(Link)`
    padding: 4px 4px;
    position: relative;
    cursor: pointer;
    font-family: 'Epilogue-Regular', sans-serif;
    font-weight: 400;
    font-size: 16px;
    line-height: 150%;


    &::before {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: 100%;
        background-color: ${theme.colors.accent};
        transform: scaleX(0);
        transform-origin: center;
        transition: ${theme.animation.transition};

    }

    &:hover, &:active {
        &::before {
            transform: scaleX(1);
        }
    };
`

// Mobile Menu
const MobileMenu = styled.nav`
    display: flex;
    flex-direction: row;
    align-items: center;
    position: relative;
`


const MobileMenuPopup = styled.div <{ isOpen: boolean }>`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #F1F1F1;
    z-index: 99999;
    transform: translateX(200%);
    transition: 0.6s ease-in-out;
    

    ${props => props.isOpen && css <{ isOpen: boolean }>`
        transform: translateX(0);
    `}
`

const StyledFlexWrapper = styled(FlexWrapper)`
    padding: 60px 40px;

`

const BurgerButton = styled.button<{ isOpen: boolean }>`
    position: fixed;
    top: -45px;
    right: -35px;
    width: 120px;
    height: 120px;
    z-index: 999999;

    @media ${theme.media.mobile} {
        right: -50px;
    }

    span {
        display: block;
        width: 24px;
        height: 2px;
        background-color: ${theme.colors.button};
        position: absolute;
        left: 30px;
        bottom: 35px;
        

        ${props => props.isOpen && css<{ isOpen: boolean }>`
            background-color: rgba(255, 255, 255, 0);
            bottom: 35px;
        `}
        
        &::before {
            content: '';
            display: block;
            width: 24px;
            height: 2px;
            background-color: ${theme.colors.button};
            position: absolute;
            transform: translateY(-8px);


            ${props => props.isOpen && css<{ isOpen: boolean }>`
                transform: rotate(-45deg) translateY(0);
                background-color: #4F4F4F;
            `}
        }

        &::after {
            content: '';
            display: block;
            width: 16px;
            height: 2px;
            background-color: ${theme.colors.button};
            position: absolute;
            transform: translateY(8px);

            ${props => props.isOpen && css<{ isOpen: boolean }>`
                transform: rotate(45deg) translateY(0);
                width: 24px;
                background-color: #4F4F4F;
            `}
        }
    }
`
// Desktop Menu
const DesktopMenu = styled.nav`
    display: flex;
    gap: 32px;
`


const Button = styled.button`
    color: white;
    width: 111px;
    height: 40px;
    opacity: 1;
    background-color: ${theme.colors.button};
    cursor: pointer;

    @media ${theme.media.mobile} {
        margin-right: 40px;
    }
    
    &:hover {
        border: 1px solid  ${theme.colors.button};
        background-color: ${theme.colors.buttonHover};
        color: ${theme.colors.button};
        
    }
`

const Burger = styled.button`
    width: 60px;
    height: 60px;
    color: black;
    z-index: 999999;
`
export const S = {
    Menu,
    MenuItem,
    NavLink,
    MobileMenu,
    StyledFlexWrapper,
    BurgerButton,
    MobileMenuPopup,
    DesktopMenu,
    Button,
    Burger
}