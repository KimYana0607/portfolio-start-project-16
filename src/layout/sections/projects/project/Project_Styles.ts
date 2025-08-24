import styled from "styled-components";
import {theme} from "../../../styles/Theme.ts";

const Project = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
`

const MiniTitle = styled.h3`
    font-size: clamp(15px, calc(15px + (15 * (100vw - 375px) / (1440 - 375))), 16px);
    margin-bottom: 16px;
`

const Title = styled.h4`
    font-size: clamp(43px, calc(43px + (43 * (100vw - 375px) / (1440 - 375))), 45px);
    line-height: 120%;
    max-width: 434px;
`

const TwoTitle = styled.h3`
    font-family: 'Epilogue-ExtraBold', sans-serif;
    font-size: clamp(43px, calc(43px + (43 * (100vw - 375px) / (1440 - 375))), 45px);
    line-height: 120%;
    max-width: 434px;

    @media ${theme.media.tablet} {
        max-width: 700px;
        left: 0;
    }
`


const Text = styled.p`
    font-family: 'Epilogue-Regular', sans-serif;
    font-size: clamp(17px, calc(17px + (17 * (100vw - 375px) / (1440 - 375))), 18px);
    max-width: 433px;
    padding-top: 40px;
    padding-bottom: 46px;
    text-align: justify;

    @media ${theme.media.tablet} {
        max-width: 600px;
        padding-top: 0;
    }
`


const Button = styled.button`
    height: 40px;
    font-family: Epilogue-Regular, sans-serif;
    font-weight: 400;
    font-size: 16px;
    line-height: 150%;
    cursor: pointer;
    color: white;
    position: relative;
    align-self: flex-start;

    span {
        display: block;
        background-color: ${theme.colors.primaryBg};
        width: 12px;
        height: 2px;
        position: absolute;
        transform: translate(70px, -60px);
        rotate: 30deg;
        border-radius: 5px;

        &::before {
            content: '';
            background-color: ${theme.colors.primaryBg};
            width: 12px;
            height: 2px;
            position: absolute;
            transform: translate(5px, 0px);
            rotate: 120deg;
            border-radius: 5px;

        }
    }

    &::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2px;
        background-color: white;
        transform: scaleX(0);
        transform-origin: center;
        transition: transform 0.4s ease;
    }

    &:hover::after {
        transform: scaleX(1);
    }
`

export const S = {
    Project,
    MiniTitle,
    Title,
    TwoTitle,
    Text,
    Button,
}