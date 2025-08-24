import {Icon} from "../../../component/icon/Icon.tsx";
import styled from "styled-components";

const footerItems = [
    {
        iconId: 'facebook'
    },
    {
        iconId: 'instagram'
    },
    {
        iconId: 'twitter'
    },
    {
        iconId: 'linkedin'
    },
]

export const SocialLinks: React.FC = () => {
    return (
        <SocialList>
            {footerItems.map((s, index) => {
                return (
                    <SocialItem key={index}>
                        <Icon height={'24px'} width={'24px'} viewBox={'0 0 24px 24px'}
                              iconId={s.iconId}/>
                    </SocialItem>
                )
            })}
        </SocialList>
    )
        ;
};

const SocialList = styled.ul`
  display: flex;
  flex-direction: row;
  gap: 12px;
`

const SocialItem = styled.li`
  display: flex;
  justify-content: center;
  cursor: pointer;
`

