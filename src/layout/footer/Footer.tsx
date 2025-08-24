import {S} from './Footer_styles.ts'
import {Container} from "../../component/Container.ts";
import {FlexWrapper} from "../../component/FlexWrapper.ts";
import {FooterMenuInput} from "./footerMenu/menuInput/FooterMenuInput.tsx";
import {SocialLinks} from "./socialLinks/SocialLinks.tsx";
import {MenuFooter} from "./footerMenu/MenuFooter.tsx";


export const Footer: React.FC = () => {
    return (
        <S.Footer>
            <Container>
                <S.StyledFlexWrapper direction={'column'} gap={'144px'}>
                    <FlexWrapper justify={'space-between'} wrap={'wrap'} gap={'30px'}>
                        <FlexWrapper direction={'column'} gap={'30px'}>
                            <S.FaYandexInternational/>
                            <MenuFooter/>
                        </FlexWrapper>
                        <FooterMenuInput/>
                    </FlexWrapper>
                    <FlexWrapper justify={'space-between'}>
                        <S.Text>2022 Relume. All right reserved.</S.Text>
                        <SocialLinks/>
                    </FlexWrapper>
                </S.StyledFlexWrapper>
            </Container>
        </S.Footer>
    );
};
