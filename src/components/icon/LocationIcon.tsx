import React from 'react';
import { Svg, Path, Rect } from 'react-native-svg';

type LocationIconProps = {
  color?: string;
};

export function LocationIcon({ color = '#FFF' }: LocationIconProps) {
    return (
        <Svg width={64} height={64} viewBox="0 0 48 48">
            <Rect width="48" height="48" fill="none"/>

            <Path fill={color} d="M24,4a12,12,0,0,0-2,23.8V42a2,2,0,0,0,4,0V27.8A12,12,0,0,0,24,4Zm0,16a4,4,0,1,1,4-4A4,4,0,0,1,24,20Z"/>

        </Svg>
    )
}
