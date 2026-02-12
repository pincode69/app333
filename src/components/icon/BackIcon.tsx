import React from 'react';
import { Svg, Path } from 'react-native-svg';

type BackIconProps = {
  color?: string;
};

export function BackIcon({ color = '#FFF' }: BackIconProps) {
    return (
        <Svg fill={color} width={24} height={24} viewBox="0 0 20 20">
            <Path d="M19 7v6c0 1.103-.896 2-2 2H3v-3h13V8H5v2L1 6.5 5 3v2h12a2 2 0 0 1 2 2z"/>
        </Svg>
    )
}
