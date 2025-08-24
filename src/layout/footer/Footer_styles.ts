import styled from "styled-components";
import {FaYandexInternational as FaYandexInternationalIcon} from "react-icons/fa";
import {theme} from "../styles/Theme.ts";
import {FlexWrapper} from "../../component/FlexWrapper.ts";

const FaYandexInternational = styled(FaYandexInternationalIcon)`
    width: 50px;
    height: 50px;
    color: black;
    cursor: pointer;
`

const Footer = styled.footer`
    padding-top: 80px;
    padding-bottom: 20px;
    position: relative;
    display: flex;
    justify-content: center;
    width: 100%;
    
    &::before {
        content: '';
        max-width: 1380px;
        position: absolute;
        width: 90%;
        height: 1px;
        background-color: black;
        top: 290px;

        @media screen and (max-width: 795px) {
            top: 424px;
        }
    }
`

const StyledFlexWrapper = styled(FlexWrapper)`
    @media screen and (max-width: 795px) {
        gap: 100px;
    }
`

const Text = styled.small`
    font-family: 'Roboto', sans-serif;
    font-weight: 400;
    font-size: 12px;

    @media ${theme.media.tablet} {
        padding-left: 0;
        padding-right: 0;
    }
`

export const S = {
    Footer,
    StyledFlexWrapper,
    FaYandexInternational,
    Text,
}