const cardRating = document.getElementById('rating-state');
const cardThankYou = document.getElementById('thank-you-state');
const ratingForm = document.querySelector('.card__form');
const scoreDisplay = document.getElementById('selected-rating');

// Submit action
ratingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(ratingForm);
    const rating = formData.get('rating');

    if (rating) {
        scoreDisplay.textContent = rating;

        cardRating.setAttribute('hidden', 'true');
        cardThankYou.removeAttribute('hidden');
    } else {
        alert('Please select a rating before submitting');
    }
});