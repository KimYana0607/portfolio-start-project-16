import {createGlobalStyle} from 'styled-components';
import {theme} from "./Theme.ts";
import EpilogueThin from './../../assets/fonts/Epilogue-Thin.woff2'
import EpilogueExtraLight from './../../assets/fonts/Epilogue-ExtraLight.woff2'
import EpilogueLight from './../../assets/fonts/Epilogue-Light.woff2'
import EpilogueRegular from './../../assets/fonts/Epilogue-Regular.woff2'
import EpilogueSemiBold from './../../assets/fonts/Epilogue-SemiBold.woff2'
import EpilogueBold from './../../assets/fonts/Epilogue-Bold.woff2'
import EpilogueExtraBold from './../../assets/fonts/Epilogue-ExtraBold.woff2'
import EpilogueBlack from './../../assets/fonts/Epilogue-Black.woff2'

export const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: 'Epilogue-Thin';
    src: url(${EpilogueThin}) format('woff2');
    font-weight: 100;
    font-display: swap;
  }

  @font-face {
    font-family: 'Epilogue-ExtraLight';
    src: url(${EpilogueExtraLight}) format('woff2');
    font-weight: 200;
    font-display: swap;
  }

  @font-face {
    font-family: 'Epilogue-Light';
    src: url(${EpilogueLight}) format('woff2');
    font-weight: 300;
    font-display: swap;
  }

  @font-face {
    font-family: 'Epilogue-Regular';
    src: url(${EpilogueRegular}) format('woff2');
    font-weight: 400;
    font-display: swap;
  }

  @font-face {
    font-family: 'Epilogue-SemiBold';
    src: url(${EpilogueSemiBold}) format('woff2');
    font-weight: 600;
    font-display: swap;
  }

  @font-face {
    font-family: 'Epilogue-Bold';
    src: url(${EpilogueBold}) format('woff2');
    font-weight: 700;
    font-display: swap;
  }

  @font-face {
    font-family: 'Epilogue-ExtraBold';
    src: url(${EpilogueExtraBold}) format('woff2');
    font-weight: 800;
    font-display: swap;
  }

  @font-face {
    font-family: 'Epilogue-Black';
    src: url(${EpilogueBlack}) format('woff2');
    font-weight: 900;
    font-display: swap;
  }

  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Roboto', -apple-system, BlinkMac SystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: ${theme.colors.font};
      min-width: 375px;
  }

  a {
    text-decoration: none;
    color: ${theme.colors.font};
    cursor: pointer;
  }

  ul {
    list-style: none;
  }

  button {
    background-color: unset;
    border: none;
    font-family: 'Epilogue-Regular regular', sans-serif;
    font-weight: 400;
    font-size: 16px;
    line-height: 150%;
      
  }

  section {
    padding-top: 110px;
    padding-bottom: 110px;

    @media ${theme.media.mobile} {
      padding-top: 60px;
      padding-bottom: 60px;
    }
  }

  section:nth-of-type(odd) {
    background-color: ${theme.colors.primaryBg};
  }

  section:nth-of-type(even) {
    background-color: ${theme.colors.secondaryBg};
  }


  h2 {
    font-family: EpilogueExtraBold, sans-serif;
    font-size: 150px;
    line-height: 110%;
    letter-spacing: 0;
    color: ${theme.colors.font};
  }

  h3 {
    font-family: Epilogue-SemiBold, sans-serif;
    line-height: 150%;
  }

  h4 {
    font-family: Epilogue-ExtraLight, sans-serif;
    line-height: 123%;
  }

  p {
    line-height: 150%;
  }
`