import { portfolioItems } from "../utils/data.js";
import { PortfolioItemCard } from "../components/ui/PortfolioItemCard";
import { Box, Flex, Heading, SimpleGrid } from "@chakra-ui/react";

export const PortfolioPage = ({ setSelectedItem }) => {
  return (
    <>
      <Box bg="gray.50" minH="100vh" px={6} py={6}>
        <Flex direction="column" align="center" px={6} py={12}>
          <Heading mb={6}>Mijn Projecten</Heading>
          <SimpleGrid columns={[1, 2, 3, 4]} spacing={6} px={6} py={4}>
            {portfolioItems.map((item) => (
              <PortfolioItemCard
                key={item.id}
                item={item}
                onClick={() => setSelectedItem(item)}
              />
            ))}
          </SimpleGrid>
        </Flex>
      </Box>
    </>
  );
};
