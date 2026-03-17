let allBikes = [];

$(document).ready(function () {
  fetchBikesData();
});

function fetchBikesData() {
  $.ajax({
    url: "https://challenges.brainster.tech/ajax_data/data.json",
    method: "GET",
    dataType: "json",
    success: function (data) {
      allBikes = data.products;
      updateBadgeCounts();
      displayBikes(allBikes);
      setupFilterButtons();
    },
    error: function (error) {
      console.error("Error fetching data:", error);
      $("#bikes-container").html(
        '<p class="text-danger">Error loading bikes data. Please try again later.</p>'
      );
    },
  });
}

function displayBikes(bikes) {
  const container = $("#bikes-container");
  container.empty();

  bikes.forEach(function (bike) {
    const bikeCard = `
      <div class="col-4 mb-4">
        <div class="card bike-card">
          <img src="img/${bike.image}.png" class="card-img-top" alt="${bike.name}">
          <div class="card-body p-0">
            <button class="btn btn-warning w-100 d-flex justify-content-between align-items-center">
              <span class="fw-bold">${bike.name}</span>
              <span class="fw-bold">${bike.price} $</span>
            </button>
          </div>
        </div>
      </div>
    `;
    container.append(bikeCard);
  });
}

function updateBadgeCounts() {
  $("#badge-all").text(allBikes.length);

  const maleCount = allBikes.filter((bike) => bike.gender === "MALE").length;
  const femaleCount = allBikes.filter(
    (bike) => bike.gender === "FEMALE"
  ).length;
  $("#badge-male").text(maleCount);
  $("#badge-female").text(femaleCount);

  const brandCounts = {
    "LE GRAND BIKES": "legrand",
    KROSS: "kross",
    EXPLORER: "explorer",
    VISITOR: "visitor",
    PONY: "pony",
    FORCE: "force",
    "E-BYKE": "ebyke",
    IDEAL: "ideal",
  };

  Object.keys(brandCounts).forEach(function (brand) {
    const count = allBikes.filter((bike) => bike.brand === brand).length;
    $(`#badge-${brandCounts[brand]}`).text(count);
  });
}

function setupFilterButtons() {
  $(".filter-btn").on("click", function () {
    const filterType = $(this).data("filter");
    const filterValue = $(this).data("value");

    $(".filter-btn").removeClass("active");
    $(".badge").removeClass("active");

    $(this).addClass("active");

    $(this).siblings(".badge").addClass("active");

    let filteredBikes;

    if (filterType === "all") {
      filteredBikes = allBikes;
    } else if (filterType === "gender") {
      filteredBikes = allBikes.filter((bike) => bike.gender === filterValue);
    } else if (filterType === "brand") {
      filteredBikes = allBikes.filter((bike) => bike.brand === filterValue);
    }

    displayBikes(filteredBikes);
  });
}
