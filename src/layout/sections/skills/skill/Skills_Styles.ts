import styled from "styled-components";
import {theme} from "../../../styles/Theme.ts";

const Skill = styled.div`
  display: flex;
  justify-content: center;
`

const SkillList = styled.ol`
  list-style: none;
  counter-reset: skill-counter;
  color: white;
  display: grid;
  flex-wrap: wrap;
  grid-template-columns: repeat(3, 1fr);
  gap: 60px;
  
  @media screen and (max-width: 1301px){
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media screen and (max-width: 870px){
    grid-template-columns: repeat(1, 1fr);
    gap: 50px;
  }
`

const SkillItem = styled.li`
  counter-increment: skill-counter;
  position: relative;
  padding-left: 110px;

  @media ${theme.media.tablet}{
    padding-left: 100px;
  }
  
  @media ${theme.media.mobile}{
    padding-left: 70px;
  }
  
  &::before {
    font-weight: 100;
    color: white;
    line-height: 100%;
    font-size: clamp(45px, calc(45px + (45 * (100vw - 375px) / (1440 - 375))), 70px);
    content: counter(skill-counter, decimal-leading-zero) ".";
    position: absolute;
    left: 0;
    top: 20px;
    font-family: Epilogue-Thin, sans-serif;
  }
`

const Title = styled.h3`
  font-family: Epilogue-Light, sans-serif;
  font-weight: 300;
  line-height: 100%;
  color: white;
  font-size: clamp(25px, calc(25px + (25 * (100vw - 375px) / (1440 - 375))), 30px);
`

const Text = styled.p`
  color: white;
  font-family: Epilogue-ExtraLight, sans-serif;
  line-height: 123%;
  font-size: clamp(14px, calc(14px + (14 * (100vw - 375px) / (1440 - 375))), 18px);
  max-width: 450px;
    text-align: justify;
`

export const S = {
    Skill,
    SkillList,
    SkillItem,
    Title,
    Text
}