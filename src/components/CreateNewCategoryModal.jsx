import React,{useState,useRef} from 'react'
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  Button,
  useDisclosure,
  useToast,
  Box,
  Select,
} from '@chakra-ui/react';

function CreateNewCategoryModal() {

  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const initialRef = useRef();

  return (
    <Box>
      <Button colorScheme='violet' onClick={onOpen}>
        Create New Category
      </Button>
      <Modal initialFocusRef={initialRef} isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Create new product category</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <FormControl>
              <FormLabel>Category Name</FormLabel>
              <Input
                ref={initialRef}
                placeholder='Name'
                name='category'
                focusBorderColor='violet.500'
                
              />
            </FormControl>
            <FormControl mt={4}>
              <FormLabel>description</FormLabel>
              <Input
                placeholder='Description'
                name='description'
                focusBorderColor='violet.500'
               
              />
            </FormControl>
           
          </ModalBody>
          <ModalFooter>
            <Button mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button
              isLoading={loading}
              colorScheme='violet'
              
            >
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  )
}

export default CreateNewCategoryModal
