import styled from "styled-components";
import {FlexWrapper} from "../../../component/FlexWrapper.ts";
import {theme} from "../../styles/Theme.ts";



interface BcgImgProps {
    bc: string;
}

const Projects = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding-top: 100px;
  padding-bottom: 100px;
  position: relative;
`

const BcgImg = styled.div<BcgImgProps>`
  position: relative;
  min-height: 450px;
  padding: 90px 35px;
  color: white;
  background-image: url(${props => props.bc});
  background-size: cover;
  background-position: center;

  @media ${theme.media.tablet}{
    min-height: 450px;
    padding: 60px;
  }
    
    @media ${theme.media.mobile}{
    padding: 60px 25px;
  }
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1;
  }

  > * {
    position: relative;
    z-index: 2;
  }
`

const SectionTitle = styled.h2`
  font-weight: 800;
  line-height: 93%;
  margin-top: 60px;
  margin-bottom: 80px;
  font-size: clamp(65px, calc(65px + (65 * (100vw - 375px) / (1440 - 375))), 120px);
`

const StyledFlexWrapper = styled(FlexWrapper)`
    @media ${theme.media.tablet}{
    gap: 40px;
    }
`


export const S = {
    Projects,
    BcgImg,
    SectionTitle,
    StyledFlexWrapper
}