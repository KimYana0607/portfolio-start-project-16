import {Skill} from "./skill/Skill.tsx";
import styled from "styled-components";
import {Container} from "../../../component/Container.ts";

const skillData = [
    {
        title: 'React',
        text: 'consectetur adipiscing elit duis tristique sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus vitae congue',
    },
    {
        title: 'Styled Components',
        text: 'consectetur adipiscing elit duis tristique sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus vitae congue',
    },
    {
        title: 'Figma',
        text: 'consectetur adipiscing elit duis tristique sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus vitae congue',
    },
    {
        title: 'HTML',
        text: 'consectetur adipiscing elit duis tristique sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus vitae congue',
    },
    {
        title: 'CSS',
        text: 'consectetur adipiscing elit duis tristique sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus vitae congue',
    },
    {
        title: 'Design',
        text: 'consectetur adipiscing elit duis tristique sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus vitae congue',
    },
]


export const Skills: React.FC = () => {
    return (
        <StyledSkills id={'skills'}>
            <SkillsContainer>
                    <Skill skills={skillData}/>
            </SkillsContainer>
        </StyledSkills>
    );
};

const StyledSkills = styled.section`
  width: 100%;
`

const SkillsContainer = styled(Container)`
  max-width: 1400px;
  min-height: 350px;
  width: 100%;
  margin: 0 auto;
`