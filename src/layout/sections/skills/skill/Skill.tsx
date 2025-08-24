import {FlexWrapper} from "../../../../component/FlexWrapper.ts";
import {S} from "./Skills_Styles.ts";
import {Fade} from "react-awesome-reveal";


type SkillData = {
    title: string;
    text: string;
}

type SkillProps = {
    skills: SkillData[];
}


export const Skill: React.FC<SkillProps> = ({skills}) => {
    return (
        <S.Skill>
            <FlexWrapper gap={'18px'}>
                <S.SkillList>
                    <Fade>
                    {skills.map(({title, text}, index) => (
                        <S.SkillItem key={index}>
                            <FlexWrapper direction={'column'} gap={'5px'}>
                                <S.Title>{title}</S.Title>
                                <S.Text>{text}</S.Text>
                            </FlexWrapper>
                        </S.SkillItem>
                    ))}
                    </Fade>
                </S.SkillList>
            </FlexWrapper>

        </S.Skill>
    );
};
