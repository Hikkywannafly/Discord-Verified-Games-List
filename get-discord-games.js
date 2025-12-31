const fs = require('fs');
const path = require('path');

// Configuration
const API_ENDPOINT = 'https://discord.com/api/v10/applications/detectable';
const OUTPUT_FILE = path.join(__dirname, 'detectable-games.json');

// Get token from environment variable or command line argument
const token = process.env.DISCORD_TOKEN || 'your_token_here';

if (!token) {
    console.error('Error: Discord user token is required.');
    console.error('Usage: node get-discord-games.js <YOUR_TOKEN>');
    console.error('Or set DISCORD_TOKEN environment variable.');
    console.log('\nTo get your token:');
    console.log('1. Open Discord in your browser.');
    console.log('2. Open Developer Tools (F12) -> Network tab.');
    console.log('3. Filter by "XHR" and click on any request (e.g., "science" or "messages").');
    console.log('4. Look for the "authorization" header in the Request Headers.');
    process.exit(1);
}

async function fetchGames() {
    console.log('Fetching detectable games list from Discord...');

    try {
        const response = await fetch(API_ENDPOINT, {
            headers: {
                'Authorization': token,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();

        console.log(`Successfully fetched ${data.length} games.`);

        // Save to file
        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(data, null, 2), 'utf8');
        console.log(`List saved to: ${OUTPUT_FILE}`);

        // Log a preview of the first item to verify structure
        if (data.length > 0) {
            console.log('\nPreview of the first item:');
            console.log(JSON.stringify(data[0], null, 2));
        }

    } catch (error) {
        console.error('Failed to fetch games:', error.message);
        if (error.message.includes('401')) {
            console.error('Please check if your token is valid.');
        }
    }
}

fetchGames();
