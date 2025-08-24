import styled from "styled-components";
import {theme} from "../../styles/Theme.ts";

const Main = styled.section`
  min-height: 100vh;
  display: flex;
  margin: 0 auto;
  align-items: center;
  justify-content: center;
  position: relative;
  
  @media ${theme.media.tablet}{
    min-height: 0;
  }
`

const ContainerTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  z-index: 999;
`


const Title = styled.h2`
  font-size: clamp(75px, calc(75px + (75 * (100vw - 375px) / (1440 - 375))), 150px);
  color: ${theme.colors.font};
  white-space: nowrap;
  margin-top: 20px;
`

const Text = styled.h1`
  font-family: 'Epilogue-Light', sans-serif;
  font-weight: 300;
  line-height: 150%;
  max-width: 600px;
  font-size: clamp(24px, calc(24px + (24 * (100vw - 375px) / (1440 - 375))), 40px);
  
  p {
    display: none;
  }
`

const Photo = styled.img`
  object-fit: cover;
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 3;
`

const PhotoWrapper = styled.div`
  position: relative;
  
  max-width: 570px;
  height: 100%;
  z-index: 1;
  margin-left: -192px;
  transform: translateX(50px);
  
  @media screen and (max-width: 1220px){
    width: 100%;
    margin-top: 50px;
    margin-left: -40px;
  }

  @media ${theme.media.tablet}{
    width: 80%;
    transform: translateX(120px);
  }
  
  @media ${theme.media.mobile}{
    width: 80%;
    margin-top: 10px;
    transform: translateX(75px);
  }
  
  &::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background-color: #E7E7E7;
    transform: rotate(-8deg);
    top: 0;
    left: 0;
    z-index: 0;
  }
`

export const S = {
    Main,
    Title,
    Photo,
    PhotoWrapper,
    ContainerTitle,
    Text
}