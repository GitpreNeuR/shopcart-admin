import { useState, useRef } from 'react';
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
  Box,
} from '@chakra-ui/react';

function CreateNewCategoryModal() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [loading, setLoading] = useState(false);

  const initialRef = useRef(null);

  const handleSave = async () => {
    try {
      setLoading(true);

      // API call here
      await new Promise((resolve) => setTimeout(resolve, 2000));

      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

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
              <FormLabel>Description</FormLabel>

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
              onClick={handleSave}
            >
              Save
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}

export default CreateNewCategoryModal;