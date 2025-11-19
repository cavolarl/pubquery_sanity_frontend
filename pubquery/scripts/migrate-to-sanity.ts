/**
 * Migration script to import data from existing API to Sanity
 *
 * Usage:
 * 1. Set up your .env file with VITE_SANITY_PROJECT_ID and VITE_SANITY_DATASET
 * 2. Update the API_BASE_URL below to your existing API
 * 3. Run: npx tsx scripts/migrate-to-sanity.ts
 */

import { createClient } from '@sanity/client'
import type { Pub } from '../src/types/Pub'
import type { Dinner } from '../src/types/Dinner'

// Configuration
const API_BASE_URL = process.env.VITE_API_BASE_URL || 'https://your-api-url.com'
const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || ''
const SANITY_DATASET = process.env.VITE_SANITY_DATASET || 'production'

// Create Sanity client with write token
const client = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  useCdn: false,
  apiVersion: '2024-01-01',
  token: process.env.SANITY_WRITE_TOKEN, // You need to create this token in Sanity project settings
})

// Helper to create or get organization
async function createOrganization(orgData: any) {
  const existing = await client.fetch(
    `*[_type == "organization" && organization_id == $id][0]`,
    { id: orgData.organization_id }
  )

  if (existing) {
    console.log(`Organization ${orgData.display_name} already exists`)
    return existing._id
  }

  const doc = await client.create({
    _type: 'organization',
    organization_id: orgData.organization_id,
    display_name: orgData.display_name,
    description: orgData.description || '',
    fb_page: orgData.fb_page || '',
    // Note: You'll need to manually upload logos or use a URL to asset conversion
  })

  console.log(`Created organization: ${orgData.display_name}`)
  return doc._id
}

// Helper to create or get venue
async function createVenue(venueData: any) {
  const existing = await client.fetch(
    `*[_type == "venue" && venue_name == $name && location == $location][0]`,
    { name: venueData.venue_name, location: venueData.location }
  )

  if (existing) {
    console.log(`Venue ${venueData.venue_name} already exists`)
    return existing._id
  }

  const doc = await client.create({
    _type: 'venue',
    venue_name: venueData.venue_name,
    location: venueData.location,
    location_group: venueData.location_group,
    address: venueData.address,
    maps_link: venueData.maps_link,
    max_capacity: venueData.max_capacity || 100,
  })

  console.log(`Created venue: ${venueData.venue_name}`)
  return doc._id
}

// Migrate pubs
async function migratePubs() {
  console.log('Fetching pubs from API...')
  const response = await fetch(`${API_BASE_URL}/api/pubs/getUpcoming`)
  const pubs: Pub[] = await response.json()

  console.log(`Found ${pubs.length} pubs to migrate`)

  for (const pub of pubs) {
    try {
      // Check if pub already exists
      const existing = await client.fetch(
        `*[_type == "pub" && event_id == $id][0]`,
        { id: pub.event_id }
      )

      if (existing) {
        console.log(`Pub ${pub.title} already exists, skipping`)
        continue
      }

      // Create or get organization reference
      const orgRef = await createOrganization({
        organization_id: pub.organization_id,
        display_name: pub.display_name,
        fb_page: pub.fb_page,
      })

      // Create or get venue reference
      const venueRef = await createVenue({
        venue_name: pub.venue_name,
        location: pub.location,
        location_group: pub.location_group,
        address: pub.address,
        maps_link: pub.maps_link,
        max_capacity: pub.max_capacity,
      })

      // Create pub event
      await client.create({
        _type: 'pub',
        event_id: pub.event_id,
        title: pub.title,
        date: pub.date,
        organization: { _type: 'reference', _ref: orgRef },
        venue: { _type: 'reference', _ref: venueRef },
        description: pub.description || '',
        fb_link: pub.fb_link || '',
        beer_price: pub.beer_price,
        cider_price: pub.cider_price,
        drink_price: pub.drink_price,
        visible: pub.visible !== false,
        ratio_visible: pub.ratio_visible || false,
        auto_created: pub.auto_created || 0,
        line_length: pub.line_length || '',
        patches: pub.patches || 0,
        member_count: pub.member_count,
        non_member_count: pub.non_member_count,
        total_attendance: pub.total_attendance,
      })

      console.log(`✓ Migrated pub: ${pub.title}`)
    } catch (error) {
      console.error(`✗ Failed to migrate pub ${pub.title}:`, error)
    }
  }

  console.log('Pub migration complete!')
}

// Migrate dinners
async function migrateDinners() {
  console.log('Fetching dinners from API...')
  const response = await fetch(`${API_BASE_URL}/api/dinners/getClosest`)
  const dinners: Dinner[] = await response.json()

  console.log(`Found ${Array.isArray(dinners) ? dinners.length : 1} dinners to migrate`)

  const dinnerArray = Array.isArray(dinners) ? dinners : [dinners]

  for (const dinner of dinnerArray) {
    try {
      // Check if dinner already exists
      const existing = await client.fetch(
        `*[_type == "dinner" && id == $id][0]`,
        { id: dinner.id }
      )

      if (existing) {
        console.log(`Dinner ${dinner.title} already exists, skipping`)
        continue
      }

      // Create or get organization reference
      const orgRef = await createOrganization({
        organization_id: dinner.organization_id,
        display_name: dinner.display_name,
      })

      // Create or get venue reference
      const venueRef = await createVenue({
        venue_name: dinner.venue_name,
        location: dinner.location,
        address: dinner.venue_address,
        maps_link: dinner.venue_maps_link,
        max_capacity: 100, // Default capacity
      })

      // Create dinner event
      await client.create({
        _type: 'dinner',
        id: dinner.id,
        title: dinner.title,
        date: dinner.date,
        signup_date: dinner.signup_date,
        organization: { _type: 'reference', _ref: orgRef },
        venue: { _type: 'reference', _ref: venueRef },
        description: dinner.description,
        signup_link: dinner.signup_link,
        event_link: dinner.event_link || '',
        allowed_guests: dinner.allowed_guests || '',
        price_without_alcohol: dinner.price_without_alcohol,
        price_with_alcohol: dinner.price_with_alcohol,
        created_by_user_id: dinner.created_by_user_id,
      })

      console.log(`✓ Migrated dinner: ${dinner.title}`)
    } catch (error) {
      console.error(`✗ Failed to migrate dinner ${dinner.title}:`, error)
    }
  }

  console.log('Dinner migration complete!')
}

// Main migration function
async function migrate() {
  console.log('Starting migration to Sanity...')
  console.log(`Project ID: ${SANITY_PROJECT_ID}`)
  console.log(`Dataset: ${SANITY_DATASET}`)
  console.log(`API URL: ${API_BASE_URL}`)

  if (!SANITY_PROJECT_ID || !process.env.SANITY_WRITE_TOKEN) {
    console.error('Error: Missing VITE_SANITY_PROJECT_ID or SANITY_WRITE_TOKEN')
    console.error('Please set these in your .env file')
    process.exit(1)
  }

  try {
    await migratePubs()
    await migrateDinners()
    console.log('✓ Migration completed successfully!')
  } catch (error) {
    console.error('✗ Migration failed:', error)
    process.exit(1)
  }
}

// Run migration
migrate()
