import { client } from './sanity'
import type { Pub } from '../types/Pub'
import type { Dinner } from '../types/Dinner'

// GROQ query fragments for reusable data structures
const organizationFields = `
  "organization_id": organization->organization_id,
  "display_name": organization->display_name,
  "logo_url": organization->logo_url.asset->url,
  "fb_page": organization->fb_page
`

const venueFields = `
  "venue_name": venue->venue_name,
  "location": venue->location,
  "location_group": venue->location_group,
  "address": venue->address,
  "maps_link": venue->maps_link,
  "max_capacity": venue->max_capacity
`

// Fetch upcoming pub events
export async function getUpcomingPubs(): Promise<Pub[]> {
  const query = `*[_type == "pub" && visible == true && dateTime(date) > dateTime(now())] | order(date asc) {
    "event_id": event_id,
    ${organizationFields},
    "cohost_display_name": cohost->display_name,
    "cohost_logo_url": cohost->logo_url.asset->url,
    title,
    "date": date,
    auto_created,
    fb_link,
    ${venueFields},
    visible,
    ratio_visible,
    member_count,
    non_member_count,
    line_length,
    total_attendance,
    description,
    beer_price,
    cider_price,
    drink_price,
    patches
  }`

  console.log('📡 Fetching upcoming pubs from Sanity...')
  const result = await client.fetch(query)
  console.log('📦 Sanity response:', {
    count: result.length,
    events: result
  })
  return result
}

// Fetch pub events for a specific week
export async function getWeekOverview(startDate: string, endDate: string): Promise<Pub[]> {
  const query = `*[_type == "pub" && visible == true && dateTime(date) >= dateTime($startDate) && dateTime(date) <= dateTime($endDate)] | order(date asc) {
    "event_id": event_id,
    ${organizationFields},
    "cohost_display_name": cohost->display_name,
    "cohost_logo_url": cohost->logo_url.asset->url,
    title,
    "date": date,
    auto_created,
    fb_link,
    ${venueFields},
    visible,
    ratio_visible,
    member_count,
    non_member_count,
    line_length,
    total_attendance,
    description,
    beer_price,
    cider_price,
    drink_price,
    patches
  }`

  return client.fetch(query, { startDate, endDate })
}

// Fetch a single pub event by ID
export async function getPubById(eventId: number): Promise<Pub | null> {
  const query = `*[_type == "pub" && event_id == $eventId][0] {
    "event_id": event_id,
    ${organizationFields},
    "cohost_display_name": cohost->display_name,
    "cohost_logo_url": cohost->logo_url.asset->url,
    title,
    "date": date,
    auto_created,
    fb_link,
    ${venueFields},
    visible,
    ratio_visible,
    member_count,
    non_member_count,
    line_length,
    total_attendance,
    description,
    beer_price,
    cider_price,
    drink_price,
    patches
  }`

  return client.fetch(query, { eventId })
}

// Fetch closest upcoming dinner
export async function getClosestDinner(): Promise<Dinner | null> {
  const query = `*[_type == "dinner" && dateTime(date) > dateTime(now())] | order(date asc) [0] {
    id,
    title,
    "date": date,
    description,
    signup_link,
    event_link,
    ${organizationFields},
    ${venueFields},
    "venue_maps_link": venue->maps_link,
    "venue_address": venue->address,
    allowed_guests,
    price_without_alcohol,
    price_with_alcohol,
    "signup_date": signup_date,
    created_by_user_id
  }`

  return client.fetch(query)
}

// Fetch organizations with their venues
export async function getOrganizationsWithVenues() {
  const query = `*[_type == "organization"] | order(display_name asc) {
    organization_id,
    display_name,
    "logo_url": logo_url.asset->url,
    description,
    fb_page,
    standard_beer_price,
    standard_cider_price,
    standard_drink_price,
    "venues": *[_type == "venue" && references(^._id)] {
      venue_name,
      location,
      location_group,
      address,
      maps_link,
      max_capacity
    }
  }`

  return client.fetch(query)
}

// Fetch all dinners (for listing pages if needed)
export async function getAllDinners(): Promise<Dinner[]> {
  const query = `*[_type == "dinner"] | order(date desc) {
    id,
    title,
    "date": date,
    description,
    signup_link,
    event_link,
    ${organizationFields},
    ${venueFields},
    "venue_maps_link": venue->maps_link,
    "venue_address": venue->address,
    allowed_guests,
    price_without_alcohol,
    price_with_alcohol,
    "signup_date": signup_date,
    created_by_user_id
  }`

  return client.fetch(query)
}
