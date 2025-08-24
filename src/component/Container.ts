import styled from "styled-components";
import {theme} from "../layout/styles/Theme.ts";

export const Container = styled.div`
  max-width: 1100px;
  width: 100%;
  min-height: 100%;
  margin: 0 auto;
  padding-left: 30px;
  padding-right: 30px;
  //outline: 1px solid #ff7b7b;

  @media ${theme.media.mobile}{
    padding-left: 14px;
    padding-right: 14px;
  }
`