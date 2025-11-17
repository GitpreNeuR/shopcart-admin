import React from 'react';
import { Flex, Icon } from '@chakra-ui/react';
import { Link, useLocation } from 'react-router-dom';

export default function NavItem({ url, icon, children, ...rest }) {

  const location = useLocation();
  const isActive = location.pathname === url;
  return (
    <Link to={url}>
      <Flex
        align='center'
        p='4'
        mx='4'
        my='3'
        borderRadius='lg'
        fontWeight="600"
        role='group'
        cursor='pointer'
        _hover={{
          bg: 'violet.400',
          color: 'white',
        }}
        bg={isActive ? 'violet.900' : 'transparent'}
        color={isActive ? 'white' : 'violet.900'}
        {...rest}
      >
        {icon && (
          <Icon
            mr='4'
            fontSize='25'
            _groupHover={{
              color: 'white',
            }}
          >
            {icon}
          </Icon>
        )}
        {children}
      </Flex>
    </Link>
  );
}
