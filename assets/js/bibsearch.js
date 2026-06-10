document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("bibsearch");
  const filterButtons = Array.from(document.querySelectorAll("[data-bibsearch-filter]"));
  const publicationsSection = document.getElementById("publications");

  if (!input || !publicationsSection) {
    return;
  }

  // actual bibsearch logic
  const filterItems = (searchTerm) => {
    publicationsSection.querySelectorAll(".bibliography, .unloaded").forEach((element) => element.classList.remove("unloaded"));
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    publicationsSection.querySelectorAll(".bibliography > li").forEach((element) => {
      const topics = element.querySelector("[data-publication-topics]")?.dataset.publicationTopics || "";
      const text = `${element.innerText} ${topics}`.toLowerCase();
      if (normalizedSearchTerm && text.indexOf(normalizedSearchTerm) === -1) {
        element.classList.add("unloaded");
      }
    });

    publicationsSection.querySelectorAll("h2.bibliography").forEach(function (element) {
      let iterator = element.nextElementSibling; // get next sibling element after h2, which can be h3 or ol
      let hideFirstGroupingElement = true;
      // iterate until next group element (h2), which is already selected by the querySelectorAll(-).forEach(-)
      while (iterator && iterator.tagName !== "H2") {
        if (iterator.tagName === "OL") {
          const ol = iterator;
          const unloadedSiblings = ol.querySelectorAll(":scope > li.unloaded");
          const totalSiblings = ol.querySelectorAll(":scope > li");

          if (unloadedSiblings.length === totalSiblings.length) {
            ol.previousElementSibling.classList.add("unloaded"); // Add the '.unloaded' class to the previous grouping element (e.g. year)
            ol.classList.add("unloaded"); // Add the '.unloaded' class to the OL itself
          } else {
            hideFirstGroupingElement = false; // there is at least some visible entry, don't hide the first grouping element
          }
        }
        iterator = iterator.nextElementSibling;
      }
      // Add unloaded class to first grouping element (e.g. year) if no item left in this group
      if (hideFirstGroupingElement) {
        element.classList.add("unloaded");
      }
    });
  };

  const updateActiveButton = (searchTerm) => {
    filterButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.bibsearchQuery === searchTerm);
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const searchTerm = button.dataset.bibsearchQuery || "";
      input.value = searchTerm;
      filterItems(searchTerm);
      updateActiveButton(searchTerm);
    });
  });

  input.value = "";
  filterItems("");
  updateActiveButton("");
});
