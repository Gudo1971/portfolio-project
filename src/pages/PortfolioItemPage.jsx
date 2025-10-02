import {
  Box,
  Heading,
  Text,
  Image,
  VStack,
  SimpleGrid,
  Button,
} from "@chakra-ui/react";

export const PortfolioItemPage = ({ item, clickFn }) => {
  return (
    <Box bg="gray.50" minH="100vh" px={6} py={12}>
      <VStack spacing={8} align="start" maxW="800px" mx="auto">
        <Image
          src={item.imageUrl}
          alt={item.title}
          borderRadius="lg"
          objectFit="cover"
          w="100%"
          maxH="400px"
          boxShadow="lg"
        />

        <Heading size="lg">{item.title}</Heading>

        <Text fontSize="md" color="gray.700" whiteSpace="pre-line">
          {item.description}
        </Text>

        <SimpleGrid columns={3} spacing={4} w="100%">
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
              minH="60px"
            >
              <Text fontWeight="semibold" wordBreak="break-word">
                {skill}
              </Text>
            </Box>
          ))}
        </SimpleGrid>

        <Button
          onClick={() => clickFn()}
          colorScheme="blue"
          variant="solid"
          alignSelf="start"
          transition="all 0.2s ease-in-out"
          _hover={{ boxShadow: "xl", transform: "scale(1.30)" }}
        >
          ← Terug naar overzicht
        </Button>
      </VStack>
    </Box>
  );
};
