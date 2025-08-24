import {Menu} from "../menuHeader/Menu.tsx";
import {S} from './../HeaderMenu_Styles.ts'
import {SocialLinks} from "../../../footer/socialLinks/SocialLinks.tsx";
import {useState} from "react";


export const MobileMenu: React.FC= ( ) => {
    const [menuIsOpen, setMenuIsOpen] = useState(false)
    const onBurgerBtnClick = () => {setMenuIsOpen(! menuIsOpen)}

    return (
        <S.MobileMenu>
            <S.Button>Let’s Talk</S.Button>
            <S.BurgerButton isOpen={menuIsOpen} onClick={onBurgerBtnClick}>
                <span></span>
            </S.BurgerButton>
            <S.MobileMenuPopup isOpen={menuIsOpen} onClick={() => {setMenuIsOpen(false )}}>
                <S.StyledFlexWrapper direction={'column'} gap={'30px'}>
                    <Menu onLinkClick={() => setMenuIsOpen(false)} />
                    <SocialLinks/>
                </S.StyledFlexWrapper>
            </S.MobileMenuPopup>
        </S.MobileMenu>
    );
};
