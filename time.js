#!/usr/bin/env node

// time - Time in different cities
// Usage: time [city]

const args = process.argv.slice(2);

if (!args[0] || args.includes('--help')) {
  console.log(`time 🌍 - World clock

Usage: time [city]

Cities: tokyo, london, nyc, sydney, paris, dubai, mumbai, singapore, losangeles, chicago

Examples:
  time tokyo
  time
`);
  process.exit(0);
}

const zones = {
  tokyo: 'Asia/Tokyo',
  london: 'Europe/London',
  nyc: 'America/New_York',
  losangeles: 'America/Los_Angeles',
  chicago: 'America/Chicago',
  sydney: 'Australia/Sydney',
  paris: 'Europe/Paris',
  dubai: 'Asia/Dubai',
  mumbai: 'Asia/Kolkata',
  singapore: 'Asia/Singapore',
};

const city = args[0].toLowerCase();
const zone = zones[city];

if (!zone) {
  console.log('Unknown city. Try: ' + Object.keys(zones).join(', '));
  process.exit(1);
}

const now = new Date();
const formatter = new Intl.DateTimeFormat('en-US', {
  timeZone: zone,
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  weekday: 'short',
});

console.log(`\n🌍 ${args[0]}: ${formatter.format(now)}\n`);