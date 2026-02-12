import React from 'react';
import { Svg, Path, LinearGradient, Stop, Ellipse } from 'react-native-svg';

export function AchievFirstIceIcon() {

    return(
        <Svg width={24} height={24} viewBox="0 0 128 128" role="img" preserveAspectRatio="xMidYMid meet">
            <LinearGradient id="IconifyId17ecdb2904d178eab9180" gradientUnits="userSpaceOnUse" x1="64" y1="66.776" x2="64" y2="141.531">
                <Stop offset="0" stopColor="#E0E0E0"/>
                <Stop offset=".305" stopColor="#F5F5F5"/>
                <Stop offset=".87" stopColor="#FFFFFF"/>
            </LinearGradient>

            <Ellipse cx="64" cy="82" rx="57.07" ry="29.74" fill="url(#IconifyId17ecdb2904d178eab9180)" />
            <LinearGradient id="IconifyId17ecdb2904d178eab9181" gradientUnits="userSpaceOnUse" x1="64.115" y1="50.815" x2="64.115" y2="112.97">
                <Stop offset="0" stopColor="#FFFFFF"/>
                <Stop offset=".559" stopColor="#F0F0F0"/>
                <Stop offset=".963" stopColor="#E8E8E8"/>
            </LinearGradient>

            <Path d="M117.95 95.7c25.01-27.3-28.72-49.4-65.53-44.38c-41.89 3.58-68.95 33.41-28.93 53.74c30.38 15.44 79.32 7.93 94.46-9.36c-.01 0-.01 0 0 0c-.01 0-.01 0 0 0zM64 109.27c-24.1 0-45.21-7.87-52.9-18.51c13.71-34.17 93.92-32.23 105.8 0c-7.69 10.63-28.8 18.51-52.9 18.51z" fill="url(#IconifyId17ecdb2904d178eab9181)" />
            <Path d="M11.1 90.76c1.8-4.48 4.75-8.34 8.53-11.59l-.67-14.21C10.58 69.7 7.27 76.23 7.27 81.5c0 4.37 3.83 9.26 3.83 9.26z" fill="#E8E8E8" />
            <Path d="M116.91 90.76c-1.8-4.48-4.55-8.4-8.52-11.63l.66-14.16c8.37 4.74 11.69 11.27 11.69 16.54c0 4.36-3.83 9.25-3.83 9.25z" fill="#E8E8E8" />
        </Svg>
    )
}
