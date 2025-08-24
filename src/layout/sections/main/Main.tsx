import {S} from './StylesMain.ts'
import photo from '../../../assets/images/Rectangle 1.png'
import {FlexWrapper} from "../../../component/FlexWrapper.ts";
import {Container} from "../../../component/Container.ts";
import styled from "styled-components";
import {theme} from "../../styles/Theme.ts";
import Typewriter from 'typewriter-effect';
import Tilt from 'react-parallax-tilt';
import React, { useState, useEffect } from "react";



export const Main: React.FC = () => {
    const [windowWidth, setWindowWidth] = useState(
        typeof window !== 'undefined' ? window.innerWidth : 0
    );

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <S.Main id={'home'}>
            <Container>
                <StyledFlexWrapper wrap={'wrap'} justify={'center'}>
                    <S.ContainerTitle>
                        <S.Title>HELLO<br/>I’M YANA</S.Title>
                        <S.Text>
                            <p>A frontend developer</p>
                            <Typewriter
                                options={{
                                    strings: ['A Frontend developer.', 'A Web Developer.', 'A Web Designer'],
                                    autoStart: true,
                                    loop: true,
                                    delay: 50
                                }}
                            />
                        </S.Text>
                    </S.ContainerTitle>
                    <Tilt className="parallax-effect-img"
                          tiltMaxAngleX={40}
                          tiltMaxAngleY={40}
                          perspective={800}
                          transitionSpeed={1500}
                          scale={1}
                          gyroscope={true}
                          tiltEnable={windowWidth > 768}>
                    <S.PhotoWrapper>
                        <S.Photo src={photo} alt="I`am" width='570px' height={'570px'}/>
                    </S.PhotoWrapper>
                    </Tilt>
                </StyledFlexWrapper>
            </Container>
        </S.Main>
    )
        ;
};


const StyledFlexWrapper = styled(FlexWrapper)`
  @media ${theme.media.tablet}{
    gap: 40px;
  }
  
  @media ${theme.media.mobile}{
    gap: 20px;
  }
`


