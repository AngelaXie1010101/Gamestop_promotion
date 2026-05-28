const gamerTypes = {
  competitive: {
    label: 'Competitive lane',
    title: 'Gear that helps every reaction count.',
    copy:
      'Low-latency accessories, performance gear, and quick deal access for players who care about speed and precision.',
    recommendations: ['Mechanical keyboards', 'Precision mice', 'Headsets', 'Controller grips'],
  },
  social: {
    label: 'Social lane',
    title: 'Keep the conversation going with your friends.',
    copy:
      'Show trending games, multiplayer picks, and social-ready accessories so players can jump into the same moment together.',
    recommendations: ['Party headsets', 'Co-op games', 'Gift cards', 'Capture gear'],
  },
  collector: {
    label: 'Collector lane',
    title: 'Limited drops and exclusive products feel worth the trip.',
    copy:
      'Make store-only items, special editions, and membership-first access impossible to miss for collectors chasing the rare stuff.',
    recommendations: ['Exclusive editions', 'Display figures', 'Store-only bundles', 'Bonus loot'],
  },
  casual: {
    label: 'Casual lane',
    title: 'Simple paths to deals, accessories, and easy wins.',
    copy:
      'Lightweight browsing, helpful search, and compact recommendations make it easy for less-frequent players to buy what they need fast.',
    recommendations: ['Wireless controllers', 'Charging docks', 'Giftable bundles', 'Budget picks'],
  },
};

const typeTabs = document.querySelectorAll('.type-tab');
const typeLabel = document.querySelector('#type-label');
const typeTitle = document.querySelector('#type-title');
const typeCopy = document.querySelector('#type-copy');
const typeRecommendations = document.querySelector('#type-recommendations');
const dealSearch = document.querySelector('#deal-search');
const dealCards = document.querySelectorAll('.deal-card');
const filterButtons = document.querySelectorAll('.filter-pill');
const xpValue = document.querySelector('#xp-value');
const claimXp = document.querySelector('#claim-xp');
const quizOptions = document.querySelectorAll('.quiz-option');
const quizResult = document.querySelector('#quiz-result');

let currentXp = 0;

function updateType(typeKey) {
  const selected = gamerTypes[typeKey];

  typeTabs.forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.type === typeKey);
  });

  typeLabel.textContent = selected.label;
  typeTitle.textContent = selected.title;
  typeCopy.textContent = selected.copy;
  typeRecommendations.innerHTML = selected.recommendations
    .map((item) => `<span>${item}</span>`)
    .join('');
}

function applyFilters() {
  const query = dealSearch.value.trim().toLowerCase();
  const activeFilter = document.querySelector('.filter-pill.is-active').dataset.filter;

  dealCards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    const tags = card.dataset.tags;
    const matchesText = !query || text.includes(query);
    const matchesFilter = activeFilter === 'all' || tags.includes(activeFilter);
    const visible = matchesText && matchesFilter;
    card.classList.toggle('is-hidden', !visible);
  });
}

typeTabs.forEach((tab) => {
  tab.addEventListener('click', () => updateType(tab.dataset.type));
});

dealSearch.addEventListener('input', applyFilters);

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    applyFilters();
  });
});

claimXp.addEventListener('click', () => {
  currentXp += 50;
  xpValue.textContent = currentXp;
  claimXp.textContent = 'XP claimed';
});

quizOptions.forEach((option) => {
  option.addEventListener('click', () => {
    const isCorrect = option.dataset.correct === 'true';
    quizResult.textContent = isCorrect
      ? 'Correct. The best conversion path is value plus clear member upside.'
      : 'Close, but the strongest move is the option that pairs value with a visible perk.';
  });
});

updateType('competitive');
applyFilters();
