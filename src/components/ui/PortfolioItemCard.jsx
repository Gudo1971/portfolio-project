import {
  Box,
  Image,
  Heading,
  Text,
  VStack,
  SimpleGrid,
} from "@chakra-ui/react";
export const PortfolioItemCard = ({ item, onClick }) => {
  return (
    <Box
      onClick={onClick}
      cursor="pointer"
      borderWidth="4px"
      borderRadius="xl"
      overflow="hidden"
      p={4}
      boxShadow="md"
      transition="all 0.2s ease-in-out"
      _hover={{ boxShadow: "xl", transform: "scale(1.10)" }}
      maxW="auto"
      h="auto"
    >
      <Image
        src={item.imageUrl}
        alt={item.title}
        borderRadius="md"
        objectFit="cover"
        maxH="350px"
        w="100%"
        mb={4}
      />

      <VStack align="start" spacing={3} Flex="1">
        <Heading size="md" mb={5}>
          {item.title}
        </Heading>
        <Text fontSize="sm" color="gray.600">
          {item.summary}
        </Text>

        <SimpleGrid columns={3} spacing={4} mt={4}>
          {item.skills.map((skill, index) => (
            <Box
              key={index}
              bg="blue.500"
              color="white"
              px={4}
              py={3}
              borderRadius="md"
              boxShadow="md"
              textAlign="center"
              display="flex"
              alignItems="center"
              justifyContent="center"
              minH="auto"
              width="auto"
            >
              <Text fontWeight="semibold" wordBreak="break-word">
                {skill}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </VStack>
    </Box>
  );
};
