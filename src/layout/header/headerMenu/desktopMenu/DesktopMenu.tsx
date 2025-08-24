import {Menu} from "../menuHeader/Menu.tsx";
import {S} from './../HeaderMenu_Styles.ts'

export const  DesktopMenu: React.FC = () => {
    return (
        <S.DesktopMenu>
            <Menu/>
            <S.Button>Let’s Talk</S.Button>
        </S.DesktopMenu>
    );
};


