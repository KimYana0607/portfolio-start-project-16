import styled from "styled-components";
import {theme} from "../../styles/Theme.ts";
import {Link} from "react-scroll";

const menuFooterItems = [
    {
        title: 'Home',
        href: 'home'
    },
    {
        title: 'Skills',
        href: 'skills'

    }, {
        title: 'Projects',
        href: 'projects'

    },
    {
        title: 'About Me',
        href: 'about me'

    },
]


export const MenuFooter: React.FC = () => {
    return (
        <StyledMenu>
            {menuFooterItems.map((item, index) => {
                return (
                    <MenuItems key={index}>
                        <NavLink
                            activeClass="active"
                            to={item.href}
                            smooth={true}
                            spy={true}
                            offset={-90}
                        >{item.title}</NavLink>
                    </MenuItems>
                )
            })}
        </StyledMenu>
    )
}
const StyledMenu = styled.ul`
    display: flex;
    flex-direction: row;
    gap: 32px;

    @media ${theme.media.mobile} {
        gap: 24px;
    }
`

const MenuItems = styled.li`
    position: relative;
    display: flex;
    justify-content: start;
`

const NavLink = styled(Link)`
    padding: 4px 4px;
    position: relative;
    cursor: pointer;
    font-family: 'Epilogue-Regular', sans-serif;
    font-weight: 400;
    font-size: 16px;
    line-height: 150%;
        
    &::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: 100%;
        background-color: ${theme.colors.accent};
        transform: scaleX(0);
        transform-origin: center;
        transition: transform 0.4s ease;
    }

    &:hover::after {
        transform: scaleX(1);
    }
;
`

