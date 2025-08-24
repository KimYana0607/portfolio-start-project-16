import styled from "styled-components";
import {theme} from "../../../styles/Theme.ts";


const Footer = styled.footer`
`

const Title = styled.h3`
    font-family: 'Epilogue-Bold', sans-serif;
    font-weight: 700;
    font-size: 16px;
    margin-top: 10px;
    text-align: start;
    padding-bottom: 10px;
`

const Form = styled.form`
    min-width: 346px;

    @media screen and (max-width: 794px) {
        width: 700px;
    }
    
    textarea {
        resize: none;
    }
`

const InputList = styled.div`
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-rows: auto auto;
    gap: 10px;;
`

const TextArea = styled.textarea`
    grid-column: 1 / span 2;
    resize: none;
    width: 100%;
    height: 48px;
    border: 1px solid ${theme.colors.button};
    padding: 12px;
    font-size: 16px;

    &:focus-visible {
        outline: 1px solid ${theme.colors.placeholderColor};
    }
`

const Input = styled.input`
    width: 100%;
    height: 48px;
    border: 1px solid ${theme.colors.button};
    padding: 12px;
    font-size: 16px;

    &:focus-visible {
        outline: 1px solid ${theme.colors.placeholderColor};
    }


    @media ${theme.media.mobile} {
        width: 100%;
    }
`;

const Button = styled.button`
    width: 130px;
    height: 48px;
    padding: 12px 24px;
    gap: 8px;
    cursor: pointer;
    font-size: 16px;
    background-color: ${theme.colors.button};
    color: white;
    
    &:hover {
        border: 1px solid ${theme.colors.button};
        background-color: ${theme.colors.buttonHover};
        color: ${theme.colors.button};
    }
`

const Text = styled.p`
    font-family: 'Roboto', sans-serif;
    font-weight: 400;
    font-size: 12px;
`

export const S = {
    Footer,
    Title,
    Form,
    InputList,
    Input,
    Button,
    Text,
    TextArea,
}