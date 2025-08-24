import {FlexWrapper} from "../../../../component/FlexWrapper.ts";
import {S} from './Project_Styles.ts'
import React, { useState, useEffect } from "react";

type projectsType = {
    miniTitle: string,
    title: string,
    twoTitle: string,
    text: string
}


export const Project: React.FC<projectsType> = (props) => {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const gap = width <= 768 ? '25px' : '80px';
    const wrap = width <= 768 ? 'wrap' : 'nowrap';
    const justify = width <= 768 ? 'start' : 'space-around';

    return (
        <S.Project>
            <FlexWrapper wrap={wrap} gap={gap} justify={justify}>
                <FlexWrapper direction={'column'}>
                    <S.MiniTitle>{props.miniTitle}</S.MiniTitle>
                    <S.Title>{props.title}</S.Title>
                    <S.TwoTitle>{props.twoTitle}</S.TwoTitle>
                </FlexWrapper>
                <FlexWrapper direction={'column'}>
                    <S.Text>{props.text}</S.Text>
                    <S.Button>View More <span></span></S.Button>
                </FlexWrapper>
            </FlexWrapper>
        </S.Project>
    );
};
