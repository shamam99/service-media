const MOCK_OFFERS_ENDPOINT = '/data/offers.json'

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return response.json()
}

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
}

function isOfferActive(offer) {
  if (!offer?.isActive) return false

  if (!offer.validTo) return true

  const today = new Date()
  const validTo = new Date(offer.validTo)

  today.setHours(0, 0, 0, 0)
  validTo.setHours(23, 59, 59, 999)

  return validTo >= today
}

function sortOffers(offers, sortBy = 'featured') {
  const sortedOffers = [...offers]

  switch (sortBy) {
    case 'latest':
      return sortedOffers.sort(
        (a, b) => new Date(b.validFrom) - new Date(a.validFrom)
      )

    case 'endingSoon':
      return sortedOffers.sort(
        (a, b) => new Date(a.validTo) - new Date(b.validTo)
      )

    case 'name':
      return sortedOffers.sort((a, b) =>
        a.title.localeCompare(b.title, 'ar')
      )

    case 'featured':
    default:
      return sortedOffers.sort((a, b) => {
        if (a.isFeatured === b.isFeatured) {
          return new Date(b.validFrom) - new Date(a.validFrom)
        }

        return a.isFeatured ? -1 : 1
      })
  }
}

export async function getOffersData() {
  return fetchJson(MOCK_OFFERS_ENDPOINT)
}

export async function getCategories() {
  const data = await getOffersData()
  return data.categories || []
}

export async function getOffers(options = {}) {
  const {
    categoryId = 'all',
    search = '',
    activeOnly = true,
    featuredOnly = false,
    sortBy = 'featured',
  } = options

  const data = await getOffersData()
  let offers = data.offers || []

  if (activeOnly) {
    offers = offers.filter(isOfferActive)
  }

  if (featuredOnly) {
    offers = offers.filter((offer) => offer.isFeatured)
  }

  if (categoryId && categoryId !== 'all') {
    offers = offers.filter((offer) => offer.categoryId === categoryId)
  }

  if (search) {
    const query = normalizeText(search)

    offers = offers.filter((offer) => {
      const searchableText = normalizeText(
        [
          offer.title,
          offer.partnerName,
          offer.categoryName,
          offer.discountText,
          offer.shortDescription,
          offer.description,
        ].join(' ')
      )

      return searchableText.includes(query)
    })
  }

  return sortOffers(offers, sortBy)
}

export async function getFeaturedOffers() {
  return getOffers({
    activeOnly: true,
    featuredOnly: true,
    sortBy: 'featured',
  })
}

export async function getOfferById(offerId) {
  const data = await getOffersData()
  const offers = data.offers || []

  return offers.find((offer) => offer.id === offerId) || null
}

export async function getRelatedOffers(offerId, categoryId, limit = 3) {
  const offers = await getOffers({
    categoryId,
    activeOnly: true,
    sortBy: 'featured',
  })

  return offers.filter((offer) => offer.id !== offerId).slice(0, limit)
}

export async function getHeroBanners() {
  const data = await getOffersData()
  return data.heroBanners || []
}

export const offersApi = {
  getOffersData,
  getCategories,
  getOffers,
  getFeaturedOffers,
  getOfferById,
  getRelatedOffers,
  getHeroBanners,
}