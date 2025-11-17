import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  colors: {
    violet: {
      900: 'hsl(300, 28%, 21%)',
      800: 'hsl(300, 28%, 29%)',
      700: 'hsl(300, 28%, 37%)',
      600: 'hsl(300, 28%, 45%)',
      500: 'hsl(300, 31%, 52%)',
      400: 'hsl(300, 31%, 60%)',
      300: 'hsl(300, 31%, 67%)',
      200: 'hsl(300, 31%, 74%)',
      100: 'hsl(300, 31%, 81%)',
      50: 'hsl(300, 31%, 88%)',
    },
  },
});

export default theme;
