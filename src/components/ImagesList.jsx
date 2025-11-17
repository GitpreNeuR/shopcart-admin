import React, { useState } from 'react';
import { VStack, Image, HStack, Box } from '@chakra-ui/react';

function ImagesList({ images = [{ url: '' }] }) {
  const [mainImage, setMainImage] = useState(images[0]);
  return (
    <VStack display="flex" flexDirection="column">
      <Image
        src={mainImage.url}
        width='60vw'
        height='40vh'
        objectFit='cover'
        borderRadius='lg'
        
      />
      <HStack alignItems='flex-start'>
        {images.map((image, index) => {
          const { url } = image;
          return (
            <VStack key={index}>
              <Image
                src={url}
                boxSize='75px'
                objectFit='cover'
                cursor="pointer"
                borderRadius='lg'
                borderWidth={3}
                onClick={() => setMainImage(images[index])}
              />
              
            </VStack>
          );
        })}
      </HStack>
    </VStack>
  );
}

export default ImagesList;
