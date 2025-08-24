import styled from "styled-components";
import {theme} from "../../styles/Theme.ts";
import {FlexWrapper} from "../../../component/FlexWrapper.ts";

const AboutMe = styled.section`
    min-height: 1470px;
    color: white;
`

const StyledFlexWrapper = styled(FlexWrapper)`
    @media screen and (max-width: 1070px) {
        gap: 44px;
    }
`

const MiniTitle = styled.h3`
    font-family: 'Epilogue-Black', sans-serif;
    font-size: 16px;
    line-height: 150%;
`

const Title = styled.h4`
    font-family: Epilogue-Light, sans-serif;
    font-weight: 254;
    font-size: clamp(40px, calc(40px + (40 * (100vw - 375px) / (1440 - 375))), 48px);
    line-height: 120%;
    font-variant: small-caps;
    max-width: 432px;
`

const Text = styled.p`
    font-family: 'Roboto', sans-serif;
    font-weight: 400;
    font-size: 18px;
    padding-left: 30px;
    margin-top: 10px;
    max-width: 700px;
    text-align: justify;
    display: flex;
    flex-direction: column;
    gap: 16px;

    @media screen and (max-width: 1070px) {
        padding-left: 0;
        margin-top: 0;
    }
`

const Photo1 = styled.img`
    max-width: 532px;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    transform: translate(-10px, 20px);
    margin-top: 200px;

    @media screen and (max-width: 1070px) {
        width: 80%;
        margin: 30px auto;
        transform: translate(0);
    }
`

const Photo2 = styled.img`
    max-width: 440px;
    width: 100%;
    transform: translate(12px, -30px);
    margin-bottom: 20px;

    @media screen and (max-width: 1070px) {
        margin: 0 auto;
    }

    @media ${theme.media.mobile} {
        width: 74%;
        margin-top: 0;
        transform: translateX(0);
    }
`

export const S = {
    AboutMe,
    StyledFlexWrapper,
    MiniTitle,
    Title,
    Text,
    Photo1,
    Photo2
}
