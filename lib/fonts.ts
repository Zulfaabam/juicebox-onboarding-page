import localFont from 'next/font/local'

export const sohne = localFont({
  src: './fonts/Sohne-Buch.otf',
})

export const bagoss = localFont({
  src: './fonts/BagossTRIALVF.ttf',
})

export const agrandir = localFont({
  src: [
    {
      path: './fonts/PPAgrandir-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/PPAgrandir-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
  ],
})
