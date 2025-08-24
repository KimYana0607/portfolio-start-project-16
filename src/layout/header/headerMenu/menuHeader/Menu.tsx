import {S} from '../HeaderMenu_Styles.ts'

const items = [
    {
        title: 'Home',
        href: 'home'
    },
    {
        title: 'Skills',
        href: 'skills'

    },{
        title: 'Projects',
        href: 'projects'

    },
    {
        title: 'About Me',
        href: 'about me',
    },
]

type MenuProps = {
    onLinkClick?: () => void
}


export const Menu: React.FC <MenuProps>= ({onLinkClick}) => {
    return (
        <S.Menu>
            {items.map((item, index) => {
                return <S.MenuItem key={index}>
                    <S.NavLink
                        activeClass="active"
                        to={item.href}
                        smooth={true}
                        spy={true}
                        offset={-90}
                        onClick={onLinkClick}
                    >{item.title}</S.NavLink>
                </S.MenuItem>
            })}
        </S.Menu>
    );
};