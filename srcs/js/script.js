const btnFilter = document.querySelector(".btn-filter");

btnFilter.addEventListener("click", function () {
  let categorieSelected = document.getElementById("categorie").value;
  const maxPriceSelected = document.getElementById("price").value;
  const cards = document.querySelectorAll(".card");
  cards.forEach(function (card) {
	const cardCategorie = card.dataset.categorie;
	const cardPrice = card.dataset.price;
	let showCard = true;
	const haveFilterCategorie = categorieSelected !== '';
	const compareCategorie = categorieSelected.toLowerCase() !== cardCategorie.toLowerCase();
	const haveFilterPrice = maxPriceSelected !== '';
	const maxPriceCompare = parseFloat(cardPrice) > parseFloat(maxPriceSelected);
	if (haveFilterCategorie && compareCategorie)
		showCard = false;
	if (haveFilterPrice && maxPriceCompare)
		showCard = false;
	if (showCard)
	{
		card.classList.add('show');
		card.classList.remove('hide');
		
	}
	else
	{
		card.classList.remove('show');
		card.classList.add('hide');
	}
  });
});
