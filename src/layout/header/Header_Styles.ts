import {theme} from "../styles/Theme.ts";
import styled from "styled-components";
import {FaYandexInternational as FaYandexInternationalIcon} from "react-icons/fa";


const Header = styled.header`
  background-color: ${theme.colors.primaryBg};
  position: fixed;
  padding-top: 20px;
  padding-bottom: 20px;
  top: 0;
  left: 0;
  right: 0;
  z-index: 99999;
`

const FaYandexInternational = styled(FaYandexInternationalIcon)`
  width: 50px;
  height: 50px;
  color: black;
  cursor: pointer;
  
  
  @media ${theme.media.mobile}{
    width: 40px;
    height: 40px;
  }
`


export const S = {
    Header,
    FaYandexInternational
}
