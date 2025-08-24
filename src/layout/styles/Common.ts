import {theme} from "./Theme.ts";

type FontPropsType = {
    family?: string;
    weight?: number;
    color?: string;
    lineHeight?: number;
}

export const font = ({family,weight, color, lineHeight} : FontPropsType)=> `
    font-family: ${family || 'Epilogue-Regular'};
    font-weight: ${weight || 400};
    color: ${color || theme.colors.font};
    line-height ${lineHeight || 0};
`