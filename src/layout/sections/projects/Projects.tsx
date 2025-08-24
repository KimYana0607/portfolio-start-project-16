import {S} from './Projects_Styles.ts'
import images1 from '../../../assets/images/image 1.png'
import images2 from '../../../assets/images/image 2.png'
import images3 from '../../../assets/images/image 3.png'
import {Project} from "./project/Project.tsx";
import {Container} from "../../../component/Container.ts";
import {Fade} from "react-awesome-reveal";


const projectsData = [
    {
        image: images1,
        miniTitle: 'Mental Health',
        title: 'A Case Study_',
        twoTitle: 'Find Peace in Meditation',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.',
    },
    {
        image: images2,
        miniTitle: 'Fashion Show',
        title: 'A Case Study_',
        twoTitle: 'Find Peace in Meditation',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.',
    },
    {
        image: images3,
        miniTitle: 'Barbeque',
        title: 'Branding_',
        twoTitle: 'Chicken Barbeque Never Goes Wrong',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.',
    },

]

export const Projects: React.FC = () => {
    return (
        <S.Projects id={'projects'}>
            <Container>
                <S.SectionTitle>MY <br/> PROJECTS</S.SectionTitle>
                <S.StyledFlexWrapper direction={'column'} gap={'80px'}>
                    <Fade>
                        {projectsData.map((s, index) => (
                            <S.BcgImg bc={s.image} key={index}>
                                <Project
                                    miniTitle={s.miniTitle}
                                    title={s.title}
                                    twoTitle={s.twoTitle}
                                    text={s.text}
                                />
                            </S.BcgImg>
                        ))}
                    </Fade>
                </S.StyledFlexWrapper>
            </Container>
        </S.Projects>
    );
};