import localFont from 'next/font/local'
export const Poppins = localFont({
  src: [
    {
      path: './typography/Poppins-Bold.ttf',
      weight: '700',
      style: 'normal'
    },
    {
      path: './typography/Poppins-Medium.ttf',
      weight: '500',
      style: 'normal'
    }
  ]
});
