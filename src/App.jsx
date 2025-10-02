import { PortfolioPage } from "./pages/PortfolioPage";
import { useState } from "react";
import { PortfolioItemPage } from "./pages/PortfolioItemPage";

export const App = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  return selectedItem ? (
    <PortfolioItemPage
      item={selectedItem}
      clickFn={() => setSelectedItem(null)}
    />
  ) : (
    <PortfolioPage setSelectedItem={setSelectedItem} />
  );
};
