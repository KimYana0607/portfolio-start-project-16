import {S} from './AboutMe_Styles.ts'
import {FlexWrapper} from "../../../component/FlexWrapper.ts";
import {Container} from "../../../component/Container.ts";
import photo from "../../../assets/images/Photo.png";
import React, {useEffect, useState} from "react";
import Tilt from 'react-parallax-tilt';


export const AboutMe: React.FC = () => {
    const [windowWidth, setWindowWidth] = useState(
        typeof window !== 'undefined' ? window.innerWidth : 0
    );

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const wrap = windowWidth <= 1070 ? 'wrap' : 'nowrap';
    const gap = windowWidth <= 1070 ? '60px' : '200px'

    return (
        <S.AboutMe id={'about me'}>
            <Container>
                <S.StyledFlexWrapper justify={'space-around'} wrap={wrap} gap={'60px'}>
                    <FlexWrapper direction={'column'} gap={'16px'}>
                        <S.MiniTitle>About Me</S.MiniTitle>
                        <S.Title>I LOOK AT USUAL THINGS WITH MY UNSUAL EYES.</S.Title>
                        <Tilt className="parallax-effect-img"
                              tiltMaxAngleX={40}
                              tiltMaxAngleY={40}
                              perspective={800}
                              transitionSpeed={1500}
                              scale={1}
                              gyroscope={true}
                              tiltEnable={windowWidth > 768}>
                            <S.Photo1 src={photo} alt="photo"/>
                        </Tilt>
                    </FlexWrapper>
                    <FlexWrapper direction={'column'} gap={gap}>
                        <S.Text>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce varius faucibus massa
                                sollicitudin amet augue. Nibh metus a semper purus mauris duis. Lorem eu neque,
                                tristique
                                quis duis. Nibh scelerisque ac adipiscing velit non nulla in amet pellentesque.
                            </p>
                            <p>
                                Sit turpis pretium eget maecenas. Vestibulum dolor mattis consectetur eget commodo
                                vitae.
                                Amet pellentesque sit pulvinar lorem mi a, euismod risus rhoncus. Elementum
                                ullamcorper nec,
                                habitasse vulputate. Eget dictum quis est sed egestas tellus, a lectus. Quam
                                ullamcorper in
                                fringilla arcu aliquet fames arcu.Lacinia eget faucibus urna, nam risus nec
                                elementum cras
                                porta.</p>
                            <p>
                                Sed elementum, sed dolor purus dolor dui. Ut dictum nulla pulvinar vulputate sit
                                sagittis in
                                eleifend dignissim. Natoque mauris cras molestie velit. Maecenas eget adipiscing
                                quisque
                                viverra lectus arcu, tincidunt ultrices pellentesque.
                            </p>

                        </S.Text>
                        <Tilt className="parallax-effect-img"
                              tiltMaxAngleX={40}
                              tiltMaxAngleY={40}
                              perspective={800}
                              transitionSpeed={1500}
                              scale={1}
                              gyroscope={true}
                              tiltEnable={windowWidth > 768}>
                            <S.Photo2 src={photo} alt="photo"/>
                        </Tilt>

                    </FlexWrapper>
                </S.StyledFlexWrapper>
            </Container>
        </S.AboutMe>
    );
};
