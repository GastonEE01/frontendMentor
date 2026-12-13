import localFont from "next/font/local";

export const barlow = localFont({
    src: [
        {
            path: './fonts/BarlowSemiCondensed-SemiBold.ttf',
            weight: '600',
            style: 'normal',
        },
        {
            path: './fonts/BarlowSemiCondensed-Bold.ttf',
            weight: '700',
            style: 'normal',
        },
    ]
})