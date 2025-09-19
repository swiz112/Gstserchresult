const fs = require('fs');
const path = require('path');

function saveJSON(directory, baseName, data) {
    const date = new Date();
    const timestamp = date.toISOString().replace(/[:.]/g, '-');
    const fileName = `${baseName}_${timestamp}.json`;
    const filePath = path.join(directory, fileName);

    if (!fs.existsSync(directory)) {
        fs.mkdirSync(directory, { recursive: true });
    }

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    console.log(`Data saved to ${filePath}`);
}

module.exports = { saveJSON };
